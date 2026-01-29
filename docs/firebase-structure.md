# Estrutura do Firebase para o App PromoAtacado

Este documento detalha a estrutura de dados sugerida para o Firebase Realtime Database, regras de segurança iniciais e boas práticas para o desenvolvimento do aplicativo PromoAtacado, com foco em escalabilidade, monetização e conformidade com a LGPD.

## 1. Estrutura do Realtime Database

A estrutura de dados NoSQL deve ser o mais "achatada" (flat) possível para otimizar as consultas e a performance. Evite aninhamentos profundos.

```json
{
  "users": {
    "UID_DO_USUARIO_1": {
      "name": "Mercado do Bairro",
      "email": "revendedor@email.com",
      "role": "revendedor",
      "city": "São Paulo",
      "createdAt": "2024-01-01T10:00:00Z"
    },
    "UID_DO_USUARIO_2": {
      "name": "Atacado Central",
      "email": "atacadista@email.com",
      "role": "atacadista",
      "city": "São Paulo",
      "createdAt": "2024-01-02T11:00:00Z",
      "subscription": {
        "plan": "premium",
        "expiresAt": "2025-01-02T11:00:00Z"
      }
    }
  },
  "promotions": {
    "ID_DA_PROMOCAO_1": {
      "title": "Óleo de Soja 900ml - Caixa com 20",
      "description": "Oferta imperdível de óleo de soja da marca Sol.",
      "imageUrl": "https://.../imagem.jpg",
      "price": 120.50,
      "category": "Mercearia",
      "city": "São Paulo",
      "validity": "2024-12-31T23:59:59Z",
      "authorId": "UID_DO_USUARIO_2",
      "authorName": "Atacado Central",
      "createdAt": "2024-05-20T14:00:00Z",
      "isFeatured": true
    }
  },
  "shopping_lists": {
    "UID_DO_REVENDEDOR_1": {
      "ID_DA_LISTA_1": {
        "name": "Compras da Semana",
        "createdAt": "2024-05-19T09:00:00Z",
        "items": {
          "ID_DA_PROMOCAO_1": {
            "quantity": 2,
            "addedAt": "2024-05-19T09:05:00Z"
          }
        }
      }
    }
  },
  "promotions_by_city": {
    "São Paulo": {
      "ID_DA_PROMOCAO_1": true
    }
  },
  "promotions_by_category": {
    "Mercearia": {
      "ID_DA_PROMOCAO_1": true
    }
  },
  "user_promotions": {
    "UID_DO_USUARIO_2": {
      "ID_DA_PROMOCAO_1": true
    }
  }
}
```

### Justificativa da Estrutura:

-   **/users**: Armazena informações de perfil de todos os usuários. A chave é o `UID` do Firebase Auth.
-   **/promotions**: Um nó central para todas as promoções. Isso facilita a busca por uma promoção específica se o ID for conhecido.
-   **/shopping_lists**: As listas de compras são aninhadas sob o `UID` do revendedor. Isso garante que um usuário só possa acessar suas próprias listas, facilitando as regras de segurança.
-   **/promotions_by_city** e **/promotions_by_category**: Esses são **índices** para otimizar as consultas de filtragem. Em vez de percorrer todas as promoções para encontrar as de "São Paulo", você pode simplesmente consultar `promotions_by_city/São Paulo` e obter os IDs de todas as promoções relevantes. Isso é crucial para a escalabilidade.
-   **/user_promotions**: Um índice para listar rapidamente todas as promoções criadas por um atacadista específico.

## 2. Regras de Segurança Iniciais (security rules)

Estas regras garantem que apenas usuários autenticados possam ler e escrever dados, e que os usuários só possam modificar seus próprios dados.

```json
{
  "rules": {
    "users": {
      ".read": "auth != null",
      "$uid": {
        // Um usuário só pode ler e escrever seus próprios dados de perfil
        ".write": "auth != null && auth.uid === $uid",
        ".read": "auth != null && auth.uid === $uid"
      }
    },
    "promotions": {
      ".read": "auth != null",
      "$promoId": {
        // Permite escrita se não existir (criação) ou se o autor for o mesmo (edição)
        ".write": "auth != null && (newData.child('authorId').val() === auth.uid || data.child('authorId').val() === auth.uid)"
      }
    },
    "shopping_lists": {
      "$uid": {
        // Um usuário (revendedor) só pode acessar suas próprias listas de compras
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    },
    // Regras para os índices
    "promotions_by_city": { ".read": "auth != null", ".write": "auth != null" },
    "promotions_by_category": { ".read": "auth != null", ".write": "auth != null" },
    "user_promotions": { ".read": "auth != null", ".write": "auth != null" }
  }
}
```
**Observação:** As regras para os índices são mais permissivas, pois dependem da lógica da aplicação para serem atualizadas corretamente junto com o nó `/promotions`. Funções do Firebase (Cloud Functions) são ideais para manter esses índices sincronizados de forma segura e consistente.

## 3. Organização para Kodular

O Kodular interage bem com APIs REST. O Firebase Realtime Database fornece uma API REST automaticamente.

-   **Endpoint Base**: `https://[NOME-DO-PROJETO].firebaseio.com/`
-   **Estrutura Plana**: A estrutura "flat" que propusemos é ideal para o Kodular. Você pode fazer chamadas diretas para os nós que precisa, por exemplo, `GET /promotions_by_city/São%20Paulo.json`.
-   **Autenticação**: Para fazer requisições autenticadas, você precisará obter o `idToken` do usuário após o login (o componente de autenticação do Firebase no Kodular fornece isso) e passá-lo como um parâmetro de query: `?auth=<ID_TOKEN>`.

**Exemplo de chamada no Kodular:**
Para buscar promoções em São Paulo, use o bloco "Web Get" com a URL:
`https://[NOME-DO-PROJETO].firebaseio.com/promotions_by_city/São%20Paulo.json?auth=<ID_TOKEN>`

O resultado será uma lista de IDs de promoções. Você precisará, então, fazer chamadas individuais ou em lote para `GET /promotions/<ID_DA_PROMOCAO>.json` para obter os detalhes de cada uma.

## 4. Escalabilidade e Monetização

### Escalabilidade:
-   **Índices**: Como já mencionado, o uso de índices é a prática mais importante para garantir que as consultas de filtro permaneçam rápidas à medida que o número de promoções cresce.
-   **Cloud Functions for Firebase**: Use funções para tarefas assíncronas, como:
    -   Manter os índices (`promotions_by_city`, etc.) sincronizados quando uma promoção é criada/editada/excluída.
    -   Redimensionar imagens após o upload para o Firebase Storage.
    -   Enviar notificações push para revendedores sobre novas promoções.
-   **Paginação**: Em vez de carregar todas as promoções de uma vez, implemente a paginação para carregar, por exemplo, 20 itens por vez.

### Monetização (Freemium):
-   **Plano Gratuito (Freemium)**: Atacadistas podem postar um número limitado de promoções (ex: 5 por mês).
-   **Plano Premium (Pago)**:
    -   Publicações ilimitadas.
    -   Acesso a **relatórios e análises de dados** (ex: visualizações, salvamentos da promoção).
    -   **Destaque de Promoções**: Uma flag `isFeatured: true` na promoção (como no exemplo). No app, você pode criar uma seção "Destaques" no topo da lista para promoções com essa flag. Apenas usuários Premium poderiam marcar suas promoções como destaque.
    -   Acesso à ferramenta de **Otimização com IA**, que analisa os dados da promoção e sugere melhorias.

Para gerenciar isso, o nó `/users/UID_DO_USUARIO` pode conter informações sobre a assinatura (`subscription`), como no exemplo.

## 5. Conformidade com LGPD

-   **Consentimento Explícito**: No cadastro, inclua um checkbox onde o usuário deve concordar explicitamente com os Termos de Serviço e a Política de Privacidade.
-   **Direito de Acesso e Exclusão**: Garanta que o usuário possa visualizar seus dados (na tela "Minha Conta") e que haja um mecanismo para solicitar a exclusão da conta e de todos os dados associados.
-   **Dados Mínimos**: Colete apenas os dados estritamente necessários para o funcionamento do app. No nosso exemplo, são nome, email e cidade.
-   **Anonimização para Análises**: Ao gerar relatórios de dados para os atacadistas, sempre anonimize os dados dos revendedores. O atacadista deve saber que "100 usuários salvaram sua promoção", mas não *quais* usuários.
