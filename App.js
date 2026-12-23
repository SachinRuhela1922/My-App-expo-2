import React, { useState } from 'react';
import { SafeAreaView, View, TouchableOpacity, Text, Modal, Pressable, ScrollView } from 'react-native';
import HomeScreen_1 from './src/screens/HomeScreen_1';
import { callApi } from './src/api/client';

const SCREENS = {
  "home": HomeScreen_1,
};
const NAV_ITEMS = [];

export default function App() {
  const [history, setHistory] = useState(["home"]);
  const curId = history[history.length - 1];
  const ScreenComp = SCREENS[curId] || Object.values(SCREENS)[0];
  const [overlay, setOverlay] = useState(null);
  const OverlayComp = overlay && SCREENS[overlay.id];
  const openOverlay = (id, type) => setOverlay({ id, type });

  const navigate = (id) => { setOverlay(null); setHistory((h) => (SCREENS[id] ? [...h, id] : h)); };
  const goBack = () => { if (overlay) setOverlay(null); else setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h)); };
  const handleAction = async (a) => {
    if (a?.type === 'save' && a.value) await callApi(`/call/${a.value}`, 'POST', {}).catch(() => {});
    if (a?.screen) navigate(a.screen);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View style={{ flex: 1 }}>
        {ScreenComp && <ScreenComp navigate={navigate} goBack={goBack} handleAction={handleAction} openOverlay={openOverlay} />}
      </View>
      <Modal visible={!!OverlayComp} transparent animationType={overlay?.type === 'sheet' ? 'slide' : 'fade'} onRequestClose={() => setOverlay(null)}>
        <Pressable onPress={() => setOverlay(null)} style={{ flex: 1, backgroundColor: 'rgba(15,23,42,0.45)', justifyContent: overlay?.type === 'sheet' ? 'flex-end' : 'center', padding: overlay?.type === 'sheet' ? 0 : 24 }}>
          <Pressable style={{ height: '75%', backgroundColor: '#FFFFFF', borderRadius: 18, overflow: 'hidden' }}>
            {OverlayComp && <OverlayComp navigate={navigate} goBack={goBack} handleAction={handleAction} openOverlay={openOverlay} embedded />}
          </Pressable>
        </Pressable>
      </Modal>
      {NAV_ITEMS.length > 0 && (
        <View style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', paddingVertical: 8 }}>
          {NAV_ITEMS.map((it) => (
            <TouchableOpacity key={it.id} onPress={() => it.screen && navigate(it.screen)} style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: curId === it.screen ? '700' : '500', color: curId === it.screen ? '#2563EB' : '#64748B' }}>{it.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}
