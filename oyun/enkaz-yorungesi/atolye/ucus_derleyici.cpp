// Compile a projected, finite-horizon tug controller to bounded,
// piecewise-quadratic JS.
#include <algorithm>
#include <array>
#include <cmath>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <queue>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

using Vec = std::array<double, 5>;
using Readout = std::array<double, 3>;
constexpr double drive[] = {172, 208, 148}, mass[] = {1.04, .85, 1.35},
                 vmax[] = {196, 224, 169};
constexpr double cuts[] = {0, 18, 40, 78, 138, 230, 385, 650, 1600};
constexpr char vars[] = {'d', 'v', 'r', 'w', 'f'};
double limit(double x, double a, double b) {
  return std::max(a, std::min(b, x));
}
double goalSpeed(double range, double a, double cap) {
  return std::copysign(std::min({cap, 1.6 * std::abs(range),
                                 .75 * std::sqrt(2 * a * std::abs(range))}),
                       range);
}
Readout pilot(int profile, const Vec &sample) {
  int hull = profile / 3, load = profile % 3;
  double pull = drive[hull], payload = load == 2 ? 1.62 : .86,
         top = vmax[hull] * (load ? .72 : .88);
  std::array<double, 9> cost{}, end{}, strain{};
  double best = 1e12;
  for (int i = 0; i < 9; i++) {
    double u = (i - 4) * .25, d = sample[0] * 1600, v = sample[1] * 265,
           r = sample[2] * 132, cv = v + sample[3] * 160, f = sample[4] * 32,
           peak = 0;
    constexpr double dt = .085;
    for (int t = 0; t < 8; t++) {
      const double dir = r < 0 ? -1 : 1,
                   extension = std::max(0., std::abs(r) - 47.);
      const double force =
          load && extension > 0
              ? limit(extension * 9.4 + (cv - v) * dir * 2.6, 0, 410)
              : 0;
      v += (u * pull + f - .145 * v + dir * force / mass[hull]) * dt;
      cv += (f * .65 - .28 * cv - dir * force / payload) * dt;
      d -= v * dt;
      if (load)
        r += (cv - v) * dt;
      peak = std::max(peak, force / 320.);
    }
    double aim = goalSpeed(d, pull / (load ? 1.5 : 1.), top);
    const double error = (v - aim) / 43., sliding = load ? (cv - v) / 125. : 0;
    cost[i] = error * error + .09 * u * u + .25 * sliding * sliding +
              .7 * peak * peak;
    end[i] = v / 265.;
    strain[i] = limit(
        .7 * peak + .36 * std::abs(v - aim) / 150. + .12 * std::abs(u), 0, 1.3);
    best = std::min(best, cost[i]);
  }
  Readout y{};
  double total = 0;
  for (int i = 0; i < 9; i++) {
    double wt = std::exp(-std::min(45., 3.3 * (cost[i] - best)));
    total += wt;
    y[0] += wt * (i - 4) * .25;
    y[1] += wt * end[i];
    y[2] += wt * strain[i];
  }
  for (auto &v : y)
    v /= total;
  return y;
}
struct Cell {
  Vec lo, hi, mid{};
  Readout value{};
  std::array<Vec, 3> slope{}, curve{};
  double merit = 0, volume = 1;
  int split = 0, left = -1, right = -1;
  std::array<std::array<bool, 5>, 3> correction{};
};
Cell fit(int p, Vec lo, Vec hi) {
  Cell c{lo, hi};
  for (int k = 0; k < 5; k++) {
    c.mid[k] = (lo[k] + hi[k]) / 2.;
    if ((k != 2 && k != 3) || p % 3)
      c.volume *= hi[k] - lo[k];
  }
  c.value = pilot(p, c.mid);
  double top = -1;
  for (int k = 0; k < 5; k++) {
    if ((k == 2 || k == 3) && p % 3 == 0)
      continue;
    double half = (hi[k] - lo[k]) / 2.;
    Vec a = c.mid, b = c.mid;
    a[k] = lo[k];
    b[k] = hi[k];
    auto u = pilot(p, a), v = pilot(p, b);
    double importance = 0;
    for (int o = 0; o < 3; o++) {
      const double slope = (v[o] - u[o]) / (2 * half),
                   bend = (v[o] + u[o]) * .5 - c.value[o];
      c.slope[o][k] = slope;
      c.curve[o][k] = bend / (half * half);
      importance +=
          (o == 0 ? 1 : .45) * (std::abs(bend) + .15 * std::abs(v[o] - u[o]));
    }
    if (importance > top) {
      top = importance;
      c.split = k;
    }
  }
  c.merit = (top + .00001) * std::pow(c.volume, .55);
  return c;
}
std::string number(double n) {
  if (std::abs(n) < 1e-9)
    return "0";
  std::ostringstream s;
  s << std::setprecision(8) << n;
  return s.str();
}
struct Term {
  double gain;
  int id, o, k;
};
void emit(std::ostream &out, const std::vector<Cell> &tree, int id, int depth) {
  const auto &c = tree[id];
  std::string indent(depth + 1, ' ');
  if (c.left >= 0) {
    out << indent << "if (" << vars[c.split] << " < " << number(c.mid[c.split])
        << ") {\n";
    emit(out, tree, c.left, depth + 1);
    out << indent << "}\n";
    emit(out, tree, c.right, depth);
    return;
  }
  for (int o = 0; o < 3; o++) {
    double intercept = c.value[o];
    for (int k = 0; k < 5; k++)
      intercept -= c.slope[o][k] * c.mid[k];
    out << indent << "out[" << o << "] = " << number(intercept);
    for (int k = 0; k < 5; k++)
      if (std::abs(c.slope[o][k]) > 1e-8)
        out << (c.slope[o][k] < 0 ? " - " : " + ")
            << number(std::abs(c.slope[o][k])) << " * " << vars[k];
    out << ";\n";
    for (int k = 0; k < 5; k++)
      if (c.correction[o][k])
        out << indent << "out[" << o << "] += " << number(c.curve[o][k])
            << " * (" << vars[k] << (c.mid[k] < 0 ? " + " : " - ")
            << number(std::abs(c.mid[k])) << ") ** 2;\n";
  }
  out << indent << "return;\n";
}
void build(const std::filesystem::path &dir, int p, int slab, int budget) {
  // A split replaces one leaf by two: two control-flow lines and four
  // output/return lines.
  const int leaves = std::max(1, int(budget * .86) / 6);
  Vec lo{cuts[slab] / 1600., -1, -1, -1, -1},
      hi{cuts[slab + 1] / 1600., 1, 1, 1, 1};
  std::vector<Cell> tree;
  tree.reserve(2 * leaves);
  tree.push_back(fit(p, lo, hi));
  std::priority_queue<std::pair<double, int>> work;
  work.push({tree[0].merit, 0});
  while ((int)work.size() < leaves) {
    int id = work.top().second;
    work.pop();
    auto c = tree[id];
    int k = c.split;
    Vec low = c.hi, high = c.lo;
    low[k] = high[k] = c.mid[k];
    for (int side = 0; side < 2; side++) {
      int child = tree.size();
      if (side)
        tree[id].right = child;
      else
        tree[id].left = child;
      tree.push_back(fit(p, side ? high : c.lo, side ? c.hi : low));
      work.push({tree.back().merit, child});
    }
  }
  std::vector<Term> terms;
  for (int i = 0; i < (int)tree.size(); i++) {
    auto &c = tree[i];
    if (c.left >= 0)
      continue;
    for (int o = 0; o < 3; o++)
      for (int k = 0; k < 5; k++) {
        double h = (c.hi[k] - c.lo[k]) / 2.,
               gain = std::abs(c.curve[o][k]) * h * h * std::sqrt(c.volume) *
                      (o == 0 ? 1 : .45);
        if (gain > 1e-13)
          terms.push_back({gain, i, o, k});
      }
  }
  int extra = budget - 6 * leaves;
  if (extra < 0 || extra > (int)terms.size())
    throw std::runtime_error("Invalid polynomial budget");
  std::stable_sort(
      terms.begin(), terms.end(),
      [](const Term &a, const Term &b) { return a.gain > b.gain; });
  for (int i = 0; i < extra; i++) {
    auto t = terms[i];
    tree[t.id].correction[t.o][t.k] = true;
  }
  std::ofstream out(
      dir / ("ucus-" + std::to_string(p) + "-" + std::to_string(slab) + ".js"));
  out << "EnkazKilavuz.define(" << p << ", " << slab
      << ", function (d, v, r, w, f, out) {\n";
  emit(out, tree, 0, 0);
  out << "});\n";
}
int main(int argc, char **argv) {
  if (argc == 2 && std::string(argv[1]) == "--probe") {
    int profile;
    Vec sample;
    std::cout << std::setprecision(12);
    while (std::cin >> profile >> sample[0] >> sample[1] >> sample[2] >>
           sample[3] >> sample[4]) {
      if (profile < 0 || profile >= 9)
        return 2;
      const auto a = pilot(profile, sample);
      std::cout << a[0] << " " << a[1] << " " << a[2] << "\n";
    }
    return 0;
  }
  if (argc != 3)
    return 2;
  std::filesystem::path dir = argv[1];
  std::filesystem::create_directories(dir);
  const int total = std::stoi(argv[2]);
  std::array<int, 72> weight{};
  int sum = 0;
  for (int i = 0; i < 72; i++) {
    weight[i] = (i / 8 % 3 ? 11 : 6) * (i % 8 < 5 ? 11 : 8);
    sum += weight[i];
  }
  long long consumed = 0;
  for (int i = 0; i < 72; i++) {
    long long prev = consumed;
    consumed += weight[i];
    int lines = total * consumed / sum - total * prev / sum;
    build(dir, i / 8, i % 8, lines);
  }
}
