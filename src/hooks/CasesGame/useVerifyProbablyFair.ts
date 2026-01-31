import { casesService } from '@/services/cases/cases.service';
import { useMutation } from '@tanstack/react-query';

interface VerifyProvablyFairParams {
  serverSeed: string;
  clientSeed: string;
  nonce: number;
  expectedRoll: number;
}

export function useVerifyProvablyFair() {
  return useMutation<boolean, Error, VerifyProvablyFairParams>({
    mutationFn: async params => {
      return casesService.verifyProvablyFair(
        params.serverSeed,
        params.clientSeed,
        params.nonce,
        params.expectedRoll
      );
    },
  });
}
