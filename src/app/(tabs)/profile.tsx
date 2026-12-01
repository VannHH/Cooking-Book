import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '@/service/firebase';
import { useAuth } from '@/hooks/useAuth';
import { authErrorMessage } from '@/utils/authError';
import { Palette, radius, spacing, useColors, useStyles } from '@/theme';

export default function ProfileScreen() {
  const colors = useColors();
  const styles = useStyles(createStyles);
  const { user, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (mode: 'login' | 'register') => {
    if (!email.trim() || !password) {
      setError('Email dan password wajib diisi.');
      return;
    }
    setError(null);
    setBusy(true);
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (e) {
      if (__DEV__) console.log('Auth error code:', (e as { code?: string })?.code);
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
      </SafeAreaView>
    );
  }

  if (user) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.box}>
          <Text style={styles.title}>Profil</Text>
          <Text style={styles.info}>Masuk sebagai</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Pressable style={[styles.btn, styles.btnOutline]} onPress={() => signOut(auth)}>
            <Text style={[styles.btnText, { color: colors.primary }]}>Keluar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.box}>
        <Text style={styles.title}>Masuk / Daftar</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            setError(null);
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Password (min. 6 karakter)"
          placeholderTextColor={colors.muted}
          secureTextEntry
          value={password}
          onChangeText={(t) => {
            setPassword(t);
            setError(null);
          }}
        />

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <Pressable style={styles.btn} disabled={busy} onPress={() => submit('login')}>
          <Text style={styles.btnText}>{busy ? 'Memproses...' : 'Masuk'}</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnOutline]}
          disabled={busy}
          onPress={() => submit('register')}
        >
          <Text style={[styles.btnText, { color: colors.primary }]}>Daftar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    box: { padding: spacing.lg, gap: spacing.md },
    title: { fontSize: 22, fontWeight: '700', color: colors.text },
    info: { color: colors.muted },
    email: { fontSize: 16, fontWeight: '600', color: colors.text },
    input: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
      color: colors.text,
    },
    errorBox: {
      borderWidth: 1,
      borderColor: colors.danger,
      borderRadius: radius.md,
      padding: spacing.md,
    },
    errorText: { color: colors.danger, fontWeight: '500' },
    btn: {
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      padding: spacing.md,
      alignItems: 'center',
    },
    btnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.primary },
    btnText: { color: '#fff', fontWeight: '600' },
  });