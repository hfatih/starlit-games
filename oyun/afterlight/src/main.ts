import { Game } from './game';
import { $ } from './ui';

try {
  new Game();
} catch(error) {
  console.error(error);
  $('home-message').textContent='3B alan başlatılamadı. WebGL 2 ve donanım hızlandırma destekleyen bir masaüstü tarayıcısı kullan.';
  for(const id of ['new','continue','worlds','options'])$<HTMLButtonElement>(id).disabled=true;
}
