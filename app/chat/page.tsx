import { Suspense } from 'react';
import type { Metadata } from 'next';
import ChatClient from './ChatClient';

export const metadata: Metadata = {
  title: 'Truck Income Chat | Truck Income Blueprint',
  description:
    'Continue your Truck Income Blueprint conversation. Connect with our team to find the right trucking income path for your situation.',
};

export default function ChatPage() {
  return (
    <Suspense fallback={null}>
      <ChatClient />
    </Suspense>
  );
}
