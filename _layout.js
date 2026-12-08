import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { cor } from '../src/tema';

const aba = (titulo, icone) => ({
  title: titulo,
  tabBarIcon: ({ color, size }) => <Ionicons name={icone} size={size} color={color} />,
});

export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: cor.orquidea,
          tabBarInactiveTintColor: cor.ametista,
          tabBarStyle: { backgroundColor: cor.ameixa, borderTopWidth: 0 },
          tabBarLabelStyle: { fontSize: 10 },
        }}
      >
        <Tabs.Screen name="index" options={aba('Home', 'home')} />
        <Tabs.Screen name="academico" options={aba('Acadêmica', 'school')} />
        <Tabs.Screen name="profissional" options={aba('Profissional', 'briefcase')} />
        <Tabs.Screen name="projetos" options={aba('Projetos', 'rocket')} />
        <Tabs.Screen name="sobre" options={aba('Sobre', 'information-circle')} />
      </Tabs>
    </>
  );
}
