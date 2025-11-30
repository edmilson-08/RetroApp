# Retro - React Native Neo-Brutalism Auth App 🎬

Um aplicativo React Native com design Neo-Brutalism apresentando telas de autenticação modernas e vibrantes.

![Neo-Brutalism Auth Screens](C:/Users/Edmilson/.gemini/antigravity/brain/c9aafc90-3bcf-426a-aa89-07e84a7a0a67/neo_brutalism_auth_screens_1764062870069.png)

## 🎨 Design Neo-Brutalism

Este projeto implementa o estilo Neo-Brutalism com:
- **Cores vibrantes**: Fundo amarelo (#FFDD00) com alto contraste
- **Bordas grossas**: Todas os elementos têm bordas pretas de 4px
- **Cantos arredondados**: Bordas suaves em todos os componentes
- **Sombras tácteis**: Sombras offset (6px, 6px) para profundidade
- **Tipografia bold**: Fontes em negrito para máximo impacto visual

## 📱 Telas Implementadas

### 1. **Login** (`LoginScreen`)
- Campo de e-mail com ícone
- Campo de senha com ícone
- Checkbox "Lembrar de mim"
- Link "Esqueceu a senha?"
- Botão "ENTRAR"
- Link para registro

### 2. **Registro** (`RegisterScreen`)
- Campo de nome completo
- Campo de e-mail
- Campo de senha
- Botão "CRIAR CONTA"
- Link para login

### 3. **Recuperar Senha** (`ForgotPasswordScreen`)
- Texto descritivo
- Campo de e-mail
- Botão "ENVIAR LINK"
- Link "Voltar ao Login"

## 📦 Dependências Instaladas

### Core
- **expo** - Framework React Native
- **react-native-animatable** - Animações suaves
- **@react-navigation/native** - Navegação entre telas
- **@react-navigation/stack** - Stack navigator
- **react-native-gesture-handler** - Gestos touch
- **react-native-screens** - Otimização de telas
- **react-native-safe-area-context** - Safe area

## 🚀 Como Executar

### 1. Instalar Dependências
```bash
npm install
```

### 2. Iniciar o Projeto
```bash
npm start
```

### 3. Executar no Dispositivo

#### Android
```bash
npm run android
```

#### iOS (somente macOS)
```bash
npm run ios
```

#### Web
```bash
npm run web
```

### 4. Usar Expo Go
1. Instale o app **Expo Go** no seu smartphone
2. Escaneie o QR code que aparece no terminal
3. O app será carregado automaticamente

## 📂 Estrutura do Projeto

```
Retro/
├── App.tsx                                    # Navegação principal
├── src/
│   ├── components/
│   │   └── NeoBrutalistComponents.tsx        # Componentes reutilizáveis
│   └── screens/
│       ├── LoginScreen.tsx                    # Tela de login
│       ├── RegisterScreen.tsx                 # Tela de registro
│       └── ForgotPasswordScreen.tsx          # Tela recuperar senha
├── assets/                                    # Imagens e ícones
├── package.json                               # Dependências
├── app.json                                   # Configuração Expo
└── babel.config.js                           # Configuração Babel
```

## 🎭 Componentes Neo-Brutalism

### `NeoBrutalistButton`
Botão com fundo preto, texto branco, bordas grossas e sombra.

### `NeoBrutalistInput`
Campo de entrada com ícone, bordas grossas e placeholder.

### `NeoBrutalistCard`
Container branco com bordas grossas e sombra para agrupar conteúdo.

### `NeoBrutalistCheckbox`
Checkbox customizado com bordas grossas e animação.

## 🎨 Paleta de Cores

```javascript
COLORS = {
  yellow: '#FFDD00',   // Fundo principal
  black: '#000000',    // Bordas e texto
  white: '#FFFFFF',    // Cards e botões
  shadow: 'rgba(0, 0, 0, 0.15)', // Sombras
}
```

## ✨ Animações

Todas as telas usam `react-native-animatable` para:
- Entrada suave de cards (`fadeInUp`)
- Animação do logo (`fadeInDown`)
- Feedback de toque nos botões (`pulse`)

## 🛠️ Troubleshooting

### Erro ao instalar dependências
```bash
# Limpe o cache do npm
npm cache clean --force
npm install
```

### Metro bundler não inicia
```bash
# Reinicie com cache limpo
npm start -- --reset-cache
```

### Expo Go não conecta
- Certifique-se de que o smartphone e computador estão na mesma rede Wi-Fi
- Desative VPNs ou firewalls temporariamente

## 📝 Próximos Passos

- [ ] Integrar com backend de autenticação
- [ ] Adicionar validação de formulários
- [ ] Implementar recuperação de senha real
- [ ] Adicionar mais animações
- [ ] Criar tela de perfil
- [ ] Adicionar testes unitários

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues e pull requests!

---

Desenvolvido com ❤️ usando React Native + Expo + Neo-Brutalism Design
"# RetroApp"  
