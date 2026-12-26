import { networkInterfaces } from 'node:os';
import { spawn } from 'node:child_process';

function getLocalIp() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      const isIPv4 = net.family === 'IPv4' || net.family === 4;
      if (isIPv4 && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

const ip = getLocalIp();
const port = process.env.PORT || '4200';
const hosts = ['localhost', '127.0.0.1'];

if (ip) {
  hosts.push(ip);
  console.log(`\n  📱 Abre en tu celular: http://${ip}:${port}\n`);
} else {
  console.log('\n  No se detectó IP de red local. Usando solo localhost.\n');
}

const env = {
  ...process.env,
  NG_ALLOWED_HOSTS: hosts.join(','),
};

const cmd = process.platform === 'win32' ? 'cmd.exe' : 'sh';
const args =
  process.platform === 'win32'
    ? ['/c', `npx ng build ui-lib && npx ng serve demo-app --host 0.0.0.0 --port ${port}`]
    : ['-c', `npx ng build ui-lib && npx ng serve demo-app --host 0.0.0.0 --port ${port}`];

const child = spawn(cmd, args, { stdio: 'inherit', env });
child.on('exit', (code) => process.exit(code ?? 0));