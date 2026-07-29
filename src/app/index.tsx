import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { supabase } from '@/lib/supabase';
import { colors } from '@/lib/theme';
import type { Note } from '@/lib/types';

export default function ListeScreen() {
  // ----- États de l'écran -----
  const [notes, setNotes] = useState<Note[]>([]);
  const [chargement, setChargement] = useState(true); // premier chargement
  const [rafraichissement, setRafraichissement] = useState(false); // pull-to-refresh
  const [erreur, setErreur] = useState<string | null>(null);

  // Formulaire d'ajout + recherche (bonus)
  const [titre, setTitre] = useState('');
  const [ajoutEnCours, setAjoutEnCours] = useState(false);
  const [recherche, setRecherche] = useState('');

  // ----- LECTURE : charger les notes depuis Supabase -----
  const chargerNotes = useCallback(async () => {
    setErreur(null);
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('cree_le', { ascending: false });

    if (error) {
      setErreur('Impossible de charger les notes. Vérifie ta connexion puis réessaie.');
    } else {
      setNotes(data ?? []);
    }
    setChargement(false);
    setRafraichissement(false);
  }, []);

  // useEffect avec [] : s'exécute une seule fois, au montage de l'écran
  useEffect(() => {
    chargerNotes();
  }, [chargerNotes]);

  // ----- AJOUT : insérer une note puis recharger la liste -----
  const ajouterNote = async () => {
    if (!titre.trim()) return;
    setAjoutEnCours(true);
    const { error } = await supabase.from('notes').insert({ titre: titre.trim() });
    if (error) {
      setErreur("L'ajout a échoué. Réessaie dans un instant.");
    } else {
      setTitre('');
      await chargerNotes(); // rafraîchit la liste après l'insertion
    }
    setAjoutEnCours(false);
  };

  // Filtre local sur le titre (bonus recherche)
  const notesFiltrees = notes.filter((note) =>
    note.titre.toLowerCase().includes(recherche.trim().toLowerCase()),
  );

  return (
    <View style={styles.container}>
      {/* ----- Formulaire d'ajout ----- */}
      <View style={styles.ligneAjout}>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Titre de la nouvelle note…"
          placeholderTextColor={colors.muted}
          style={styles.champ}
          onSubmitEditing={ajouterNote}
          returnKeyType="done"
        />
        <Pressable
          onPress={ajouterNote}
          disabled={ajoutEnCours || !titre.trim()}
          style={[styles.boutonAjout, (ajoutEnCours || !titre.trim()) && { opacity: 0.4 }]}>
          {ajoutEnCours ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.boutonAjoutTexte}>Ajouter</Text>
          )}
        </Pressable>
      </View>

      {/* ----- Recherche (bonus) ----- */}
      <TextInput
        value={recherche}
        onChangeText={setRecherche}
        placeholder="🔍 Rechercher dans mes notes…"
        placeholderTextColor={colors.muted}
        style={[styles.champ, { marginBottom: 12 }]}
      />

      {/* ----- Les 3 états : chargement / erreur / contenu ----- */}
      {chargement ? (
        <View style={styles.centre}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={styles.texteMuet}>Chargement des notes…</Text>
        </View>
      ) : erreur ? (
        <View style={styles.centre}>
          <Text style={{ fontSize: 40 }}>😕</Text>
          <Text style={styles.texteErreur}>{erreur}</Text>
          <Pressable onPress={chargerNotes} style={styles.boutonRetry}>
            <Text style={styles.boutonAjoutTexte}>Réessayer</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={notesFiltrees}
          keyExtractor={(note) => note.id}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
          refreshControl={
            <RefreshControl
              refreshing={rafraichissement}
              onRefresh={() => {
                setRafraichissement(true);
                chargerNotes();
              }}
              tintColor={colors.accent}
            />
          }
          // État "vide" (différent selon qu'un filtre est actif ou non)
          ListEmptyComponent={
            <View style={styles.centre}>
              <Text style={{ fontSize: 40 }}>{recherche ? '🔍' : '📭'}</Text>
              <Text style={styles.texteMuet}>
                {recherche
                  ? 'Aucune note ne correspond à ta recherche.'
                  : 'Aucune note pour le moment.\nAjoute ta première note ci-dessus !'}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              // Navigation vers le détail AVEC paramètre (l'id de la note)
              onPress={() => router.push(`/note/${item.id}`)}
              style={({ pressed }) => [styles.carte, pressed && { opacity: 0.7 }]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.carteTitre} numberOfLines={1}>
                  {item.titre}
                </Text>
                <Text style={styles.carteDate}>
                  {new Date(item.cree_le).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  ligneAjout: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  champ: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  boutonAjout: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
    minWidth: 90,
    alignItems: 'center',
  },
  boutonAjoutTexte: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  boutonRetry: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 8,
  },
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  texteMuet: { color: colors.muted, fontSize: 15, textAlign: 'center', lineHeight: 22 },
  texteErreur: { color: colors.danger, fontSize: 15, textAlign: 'center', lineHeight: 22 },
  carte: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  carteTitre: { fontSize: 16, fontWeight: '700', color: colors.text },
  carteDate: { fontSize: 12, color: colors.muted, marginTop: 4 },
  chevron: { fontSize: 26, color: colors.muted },
});
