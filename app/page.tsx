import FunnelClient from './FunnelClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Truck Income Blueprint | Let\'s Get Started',
  description: 'Join the Truck Income Blueprint. Choose your path to find the right strategy for your trucking income goals.',
};

export default function Home() {
  return <FunnelClient />;
}
