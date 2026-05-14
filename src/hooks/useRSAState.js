import { useState, useMemo } from 'react';
import { E, D, N } from '../constants/rsaParams';
import { encryptMessage, decryptMessage, signMessage, verifySignature, validateMessage } from '../utils/rsaMath';

export function useRSAState() {
  const [encryptInput, setEncryptInput] = useState('Hello');
  const [signInput, setSignInput] = useState('Hello');

  const encryptValid = useMemo(() => validateMessage(encryptInput, N), [encryptInput]);
  const signValid = useMemo(() => validateMessage(signInput, N), [signInput]);

  const encryptedNums = useMemo(
    () => (encryptValid.valid && encryptInput ? encryptMessage(encryptInput, E, N) : []),
    [encryptInput, encryptValid.valid]
  );
  const decryptedText = useMemo(
    () => (encryptedNums.length ? decryptMessage(encryptedNums, D, N) : ''),
    [encryptedNums]
  );

  const signatureNums = useMemo(
    () => (signValid.valid && signInput ? signMessage(signInput, D, N) : []),
    [signInput, signValid.valid]
  );
  const verifiedText = useMemo(
    () => (signatureNums.length ? verifySignature(signatureNums, E, N) : ''),
    [signatureNums]
  );

  return {
    encryptInput, setEncryptInput,
    signInput, setSignInput,
    encryptedNums, decryptedText,
    signatureNums, verifiedText,
    encryptValid, signValid,
  };
}
