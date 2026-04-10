import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className='relative min-h-screen overflow-hidden'>
      <div className='absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem]'>
        <h1>Hello World</h1>
        <Button>Click me</Button>
      </div>
    </main>
  );
}
