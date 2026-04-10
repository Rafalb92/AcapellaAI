'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

import { signIn, signUp } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';

// ── Schemas ──────────────────────────────────────────────────────────────────

const signInSchema = z.object({
  email: z.string().email('Podaj prawidłowy adres e-mail'),
  password: z.string().min(1, 'Hasło jest wymagane'),
});

const signUpSchema = z
  .object({
    name: z.string().min(2, 'Imię musi mieć co najmniej 2 znaki'),
    email: z.string().email('Podaj prawidłowy adres e-mail'),
    password: z.string().min(8, 'Hasło musi mieć co najmniej 8 znaków'),
    confirmPassword: z.string().min(1, 'Potwierdź hasło'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Hasła nie są zgodne',
    path: ['confirmPassword'],
  });

type SignInValues = z.infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

// ── Component ─────────────────────────────────────────────────────────────────

interface AuthFormProps {
  type: 'sign-in' | 'sign-up';
}

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const isSignIn = type === 'sign-in';

  // sign-in form
  const signInForm = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  // sign-up form
  const signUpForm = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  // ── Handlers ────────────────────────────────────────────────────────────────

  async function handleSignIn(values: SignInValues) {
    await signIn.email(
      { email: values.email, password: values.password },
      {
        onSuccess: () => {
          router.push('/');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message ?? 'Błąd logowania');
        },
      },
    );
  }

  async function handleSignUp(values: SignUpValues) {
    await signUp.email(
      { name: values.name, email: values.email, password: values.password },
      {
        onSuccess: () => {
          toast.success('Konto zostało utworzone');
          router.push('/');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message ?? 'Błąd rejestracji');
        },
      },
    );
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  if (isSignIn) {
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = signInForm;

    return (
      <form onSubmit={handleSubmit(handleSignIn)} noValidate>
        <FieldGroup className='gap-5'>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor='email'>E-mail</FieldLabel>
            <Input
              id='email'
              type='email'
              placeholder='jan@przykład.pl'
              autoComplete='email'
              aria-invalid={!!errors.email}
              {...register('email')}
            />
            <FieldError errors={errors.email ? [errors.email] : []} />
          </Field>

          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor='password'>Hasło</FieldLabel>
            <Input
              id='password'
              type='password'
              placeholder='••••••••'
              autoComplete='current-password'
              aria-invalid={!!errors.password}
              {...register('password')}
            />
            <FieldError errors={errors.password ? [errors.password] : []} />
          </Field>

          <Button
            type='submit'
            size={'lg'}
            className='w-full mt-2'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logowanie…' : 'Zaloguj się'}
          </Button>
        </FieldGroup>
      </form>
    );
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = signUpForm;

  return (
    <form onSubmit={handleSubmit(handleSignUp)} noValidate>
      <FieldGroup className='gap-5'>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor='name'>Imię</FieldLabel>
          <Input
            id='name'
            type='text'
            placeholder='Jan Kowalski'
            autoComplete='name'
            aria-invalid={!!errors.name}
            {...register('name')}
          />
          <FieldError errors={errors.name ? [errors.name] : []} />
        </Field>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor='email'>E-mail</FieldLabel>
          <Input
            id='email'
            type='email'
            placeholder='jan@przykład.pl'
            autoComplete='email'
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          <FieldError errors={errors.email ? [errors.email] : []} />
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor='password'>Hasło</FieldLabel>
          <Input
            id='password'
            type='password'
            placeholder='••••••••'
            autoComplete='new-password'
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          <FieldError errors={errors.password ? [errors.password] : []} />
        </Field>

        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor='confirmPassword'>Potwierdź hasło</FieldLabel>
          <Input
            id='confirmPassword'
            type='password'
            placeholder='••••••••'
            autoComplete='new-password'
            aria-invalid={!!errors.confirmPassword}
            {...register('confirmPassword')}
          />
          <FieldError
            errors={errors.confirmPassword ? [errors.confirmPassword] : []}
          />
        </Field>

        <Button
          type='submit'
          size={'lg'}
          className='w-full mt-2'
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Tworzenie konta…' : 'Utwórz konto'}
        </Button>
      </FieldGroup>
    </form>
  );
}
