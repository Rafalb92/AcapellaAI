export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex flex-1 min-h-screen'>
      {/* Left — video panel */}
      <div className='relative hidden lg:flex lg:w-1/2 xl:w-3/5 overflow-hidden'>
        <video
          src='/auth-video.mp4'
          autoPlay
          muted
          loop
          playsInline
          className='absolute inset-0 h-full w-full object-cover'
        />
        {/* dark gradient overlay */}
        <div className='absolute inset-0 bg-linear-to-br from-black/70 via-black/40 to-transparent' />

        {/* branding */}
        <div className='relative z-10 flex flex-col justify-between p-10 text-white'>
          <div className='flex items-center gap-2.5'>
            <span className='text-xl font-bold tracking-tight'>
              Acapella AI
            </span>
          </div>

          <blockquote className='max-w-xs space-y-2'>
            <p className='text-lg leading-snug font-medium'>
              "Audio tworzone razem z&nbsp;AI — bez granic wyobraźni."
            </p>
          </blockquote>
        </div>
      </div>

      {/* Right — form panel */}
      <div className='flex flex-1 flex-col items-center justify-center p-6 lg:p-12 bg-background'>
        {children}
      </div>
    </div>
  );
}
