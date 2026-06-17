# Verzeichnis für React Hooks

## Was ist ein React-Hook?

React Hooks wurden in 16.8 eingeführt.
Sie erlauben es, State und Seiten-Effekte auch in funktionsbasierten Komponenten zu verwenden.
Vorher konnten diese nur in klassenbasierten Komponenten genutzt werden.

Hooks ermöglichen es uns wiederverwendbare State-Logik zu schreiben.

## Wie erstelle ich einen eigenen Hook?

1. Lege eine Datei an
    - Naming: use<someDescription>.ts z.B. `useUserData.ts`
2. Erstelle eine Funktion innerhalb der Datei und exportiere diese
3. Importiere und Nutze die Funktion in deiner React-Componente

Beispiel:
**useUserData.ts**
```typescript
export function useUserData(){
    const [userData, setUserData] = useState({});
     // do somethig to get User data
    return userData;
}
```

**MyComponent.tsx**
```typescript
import {useUserData} from '../hooks/useUserData';

function MyComponent () {
    const userData = useUserData();
    // do something with your userdata
}
```