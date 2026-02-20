# ClosoureJS

# 🛠️ Requisits del Sistema

L'aplicació s'ha de basar en una estructura de classes moderna, però amb mecanismes de seguretat i persistència avançats.

## 1. L'Arquitectura de l'Heroi

Has de crear una classe anomenada `Heroi` que segueixi aquestes regles:

- **Identitat:** Cada heroi té un `nom` i un `univers`.
    
- **Memòria d'Espècie:** La classe ha de portar el compte de quants herois s'han registrat en total a través d'una propietat que no pertanyi a cap individu, sinó a la "base de dades central".
    
- **El Manual d'Atac:** El mètode `atacar()` ha d'estar definit de manera que tots els herois el comparteixin des del seu llinatge, evitant duplicar el codi per a cada personatge.
    

## 2. La Caixa Forta

La vida d'un heroi (**HP**) és informació crítica.

- **Privacitat:** No pots guardar la vida com una propietat normal (ex: `this.hp = 100`). Has d'utilitzar un **Closure** dins del constructor per crear una variable "invisible" des de fora.
    
- **Interfície de Salut:** L'única manera de consultar la vida ha de ser un mètode `getVida()` i l'única manera de modificar-la ha de ser un mètode `rebreDany(punts)`.
    

## 3. Criostasi i Reanimació

L'app ha de sobreviure a un tancament de pestanya:

- **Persistència:** Cada vegada que es creï o s'actualitzi un heroi, s'ha de guardar a `localStorage`.
    
- **El Repte de la Reanimació:** En recarregar la pàgina, les dades que venen del `JSON.parse()` seran "objectes plans" (sense ànima). Has d'implementar un mecanisme d'**hidratació** (preferiblement un mètode estàtic `hidratar()`) que torni a convertir aquestes dades en instàncies reals de la classe `Heroi` amb tots els seus mètodes actius.
    

## 4. Consciència del Navegador

La teva app ha de reaccionar a l'entorn:

- **Estat de la Xarxa:** Si l'usuari perd la connexió a Internet (`navigator`), la interfície ha de canviar de color o mostrar un avís de "Mode Offline".
    
- **Dades del Sistema:** Mostra en algun lloc de la pantalla quants herois hi ha al multivers i quina és la URL actual (`location`) des de la qual s'estan gestionant.
