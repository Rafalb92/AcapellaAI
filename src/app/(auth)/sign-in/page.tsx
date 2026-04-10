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

export default function SignInPage() {
  return (
    <Card className='w-full max-w-sm gap-0'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-2xl'>Zaloguj się</CardTitle>
        <CardDescription>
          Witaj z powrotem — wprowadź swoje dane, aby kontynuować.
        </CardDescription>
      </CardHeader>

      <CardContent className='pt-4'>
        <AuthForm type='sign-in' />
      </CardContent>

      <CardFooter className='justify-center text-sm text-muted-foreground mt-4'>
        Nie masz konta?&nbsp;
        <Link
          href='/sign-up'
          className='font-medium text-foreground underline underline-offset-4 hover:text-primary'
        >
          Zarejestruj się
        </Link>
      </CardFooter>
    </Card>
  );
}
