import type { ImageMetadata } from 'astro';
import serverLogo from './assets/server-logo.png';
import operatorLogo from './assets/operator-logo.png';
import gatewayLogo from './assets/gateway-logo.png';

interface Project { id: string; name: string; logo: ImageMetadata; role: string; about: string }

export const projects: Project[] = [
  {
    id: 'server',
    name: 'Server',
    logo: serverLogo,
    role: 'Runs one world',
    about: 'Pick Vanilla, Paper, Fabric, Forge, NeoForge, Bedrock or other server software. QuMine Server downloads the game, checks the files and keeps your world when the server restarts.',
  },
  {
    id: 'operator',
    name: 'Operator',
    logo: operatorLogo,
    role: 'Manages your servers',
    about: 'Describe each server in a short YAML file, and QuMine Operator sets it up on your Kubernetes cluster. Once you connect backup storage, it can back up worlds on a schedule and restore them.',
  },
  {
    id: 'gateway',
    name: 'Gateway',
    logo: gatewayLogo,
    role: 'Sends players to the right server',
    about: 'Run several servers on one public IP, each with its own address, such as play.example.org. QuMine Gateway also works with server images from other projects. Enable Bedrock support to let Bedrock players join a Bedrock server or connect to a Java server through Geyser.',
  },
];
