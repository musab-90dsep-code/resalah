// lib/utils/errors.ts

export function getFirebaseErrorMessage(error: any): string {
  if (!error) return 'An unknown error occurred.';
  const code = error.code || error.message || '';
  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password combination.';
    case 'auth/email-already-in-use':
      return 'This email is already registered.';
    case 'auth/weak-password':
      return 'The password is too weak.';
    case 'auth/invalid-email':
      return 'The email format is invalid.';
    case 'auth/popup-closed-by-user':
      return 'The authentication window was closed.';
    default:
      return error.message || 'An error occurred during authentication.';
  }
}
