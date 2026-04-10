import Link from 'next/link';
import { AuthForm } from '@/components/auth-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SignUpPage() {
  return (
    <Card className='w-full max-w-sm gap-0'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-2xl'>Utwórz konto</CardTitle>
        <CardDescription>
          Dołącz do Acapella AI i zacznij tworzyć audio z pomocą AI.
        </CardDescription>
      </CardHeader>

      <CardContent className='pt-4'>
        <AuthForm type='sign-up' />
      </CardContent>

      <CardFooter className='justify-center text-sm text-muted-foreground mt-4'>
        Masz już konto?&nbsp;
        <Link
          href='/sign-in'
          className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
        >
          Zaloguj się
        </Link>
      </CardFooter>
    </Card>
  );
}
