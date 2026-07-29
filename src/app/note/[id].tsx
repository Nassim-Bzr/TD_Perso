import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { supabase } from '@/lib/supabase';
import { colors } from '@/lib/theme';
import type { Note } from '@/lib/types';

export default function DetailScreen() {
  // Récupère le paramètre `id` passé par la navigation (/note/<id>)
  const { id } = useLocalSearchParams<{ id: string }>();

  const [note, setNote] = useState<Note | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  // Édition du contenu (bonus "modification")
  const [contenu, setContenu] = useState('');
  const [sauvegarde, setSauvegarde] = useState(false);
  const [sauvegardee, setSauvegardee] = useState(false);

  // ----- LECTURE : charger UNE note grâce à l'id reçu en paramètre -----
  useEffect(() => {
    if (!id) return;
    supabase
      .from('notes')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          setErreur('Note introuvable — elle a peut-être été supprimée.');
        } else {
          setNote(data);
          setContenu(data.contenu ?? '');
        }
        setChargement(false);
      });
  }, [id]);

  // ----- MODIFICATION : mettre à jour le contenu (bonus) -----
  const enregistrerContenu = async () => {
    if (!note) return;
    setSauvegarde(true);
    const { error } = await supabase
      .from('notes')
      .update({ contenu })
      .eq('id', note.id);
    setSauvegarde(false);
    if (error) {
      Alert.alert('Erreur', "La note n'a pas pu être enregistrée. Réessaie.");
      return;
    }
    setSauvegardee(true);
    setTimeout(() => setSauvegardee(false), 2000);
  };

  // ----- SUPPRESSION : avec confirmation (bonus) -----
  const supprimerNote = () => {
    Alert.alert('Supprimer cette note ?', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          if (!note) return;
          const { error } = await supabase.from('notes').delete().eq('id', note.id);
          if (error) {
            Alert.alert('Erreur', 'La suppression a échoué. Réessaie.');
            return;
          }
          router.back(); // retour à la liste (qui se rechargera au montage)
        },
      },
    ]);
  };

  // ----- État : chargement -----
  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // ----- État : erreur / note absente -----
  if (erreur || !note) {
    return (
      <View style={styles.centre}>
        <Text style={{ fontSize: 40 }}>🤔</Text>
        <Text style={styles.texteErreur}>{erreur}</Text>
        <Pressable onPress={() => router.back()} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour à la liste</Text>
        </Pressable>
      </View>
    );
  }

  // ----- Affichage de la note -----
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, gap: 14 }}>
      <View style={styles.carte}>
        <Text style={styles.titre}>{note.titre}</Text>
        <Text style={styles.date}>
          Créée le{' '}
          {new Date(note.cree_le).toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>

      <Text style={styles.label}>Contenu</Text>
      <TextInput
        value={contenu}
        onChangeText={setContenu}
        placeholder="Écris le contenu de ta note ici…"
        placeholderTextColor={colors.muted}
        multiline
        style={styles.zoneContenu}
      />

      <Pressable
        onPress={enregistrerContenu}
        disabled={sauvegarde}
        style={[styles.bouton, sauvegarde && { opacity: 0.5 }]}>
        {sauvegarde ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={styles.boutonTexte}>
            {sauvegardee ? '✓ Enregistré' : 'Enregistrer le contenu'}
          </Text>
        )}
      </Pressable>

      <Pressable onPress={supprimerNote} style={styles.boutonSupprimer}>
        <Text style={styles.boutonSupprimerTexte}>Supprimer la note</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  centre: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  carte: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 16,
  },
  titre: { fontSize: 22, fontWeight: '800', color: colors.text },
  date: { fontSize: 13, color: colors.muted, marginTop: 6 },
  label: { fontSize: 14, fontWeight: '700', color: colors.muted },
  zoneContenu: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    minHeight: 160,
    textAlignVertical: 'top',
    lineHeight: 22,
  },
  bouton: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonTexte: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  boutonSupprimer: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonSupprimerTexte: { color: colors.danger, fontWeight: '700', fontSize: 15 },
  texteErreur: { color: colors.danger, fontSize: 15, textAlign: 'center', lineHeight: 22 },
});
