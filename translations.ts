export type TranslationKey =
  | 'oroWallet' | 'logout' | 'goldPriceLabel' | 'lastHour' | 'high24h'
  | 'low24h' | 'volume24h' | 'totalBalance' | 'transactionHistory'
  | 'sent' | 'received' | 'toLabel' | 'fromLabel' | 'noTransactions'
  | 'goldPriceHistory' | 'continentActivity' | 'totalUsersContinent'
  | 'giftBonusTitle' | 'giftBonusDesc' | 'bonusCodeLabel' | 'bonusCodePlaceholder'
  | 'claiming' | 'claimBonus' | 'bonusClaimedTitle' | 'bonusClaimedDesc'
  | 'languageSelectorTitle' | 'notificationSuccess' | 'notificationErrorGeneral'
  | 'notificationBonusSuccess' | 'notificationBonusError' | 'sendOro'
  | 'recipientEmail' | 'amount' | 'send' | 'confirmTransaction' | 'confirm'
  | 'cancel' | 'insufficientBalance' | 'invalidRecipient' | 'transactionDetails'
  | 'sending' | 'oroToSend' | 'loginTitle' | 'loginDesc' | 'emailLabel'
  | 'passwordLabel' | 'loginButton' | 'loggingIn' | 'recipientEmailPlaceholder'
  | 'amountPlaceholder' | 'confirmTransactionDesc' | 'to' | 'youAreSending'
  | 'invalidCredentialsError' | 'userExistsError' | 'createAccountTitle'
  | 'confirmPasswordLabel' | 'passwordMismatchError' | 'passwordPolicyError'
  | 'createAccountButton' | 'noAccountPrompt' | 'createAccount'
  | 'alreadyHaveAccountPrompt' | 'switchToLogin' | 'loading'
  | 'passwordToConfirm' | 'passwordRequiredError' | 'incorrectPasswordError'
  | 'invalidAmountError';


export const translations: Record<TranslationKey, { en: string; es: string }> = {
  // Header
  oroWallet: { en: 'ORO Wallet', es: 'Billetera ORO' },
  logout: { en: 'Logout', es: 'Cerrar Sesión' },
  
  // Login / Register
  loginTitle: { en: 'Welcome to CryptOro', es: 'Bienvenido a CryptOro' },
  createAccountTitle: { en: 'Create Your Account', es: 'Crea Tu Cuenta' },
  loginDesc: { en: 'Your Digital Gold Standard.', es: 'Su Estándar de Oro Digital.' },
  emailLabel: { en: 'Email Address', es: 'Correo Electrónico' },
  passwordLabel: { en: 'Password', es: 'Contraseña' },
  confirmPasswordLabel: { en: 'Confirm Password', es: 'Confirmar Contraseña' },
  loginButton: { en: 'Login', es: 'Iniciar Sesión' },
  createAccountButton: { en: 'Create Account', es: 'Crear Cuenta' },
  loggingIn: { en: 'Logging in...', es: 'Iniciando sesión...' },
  loading: { en: 'Loading...', es: 'Cargando...' },
  noAccountPrompt: { en: 'Don\'t have an account?', es: '¿No tienes una cuenta?' },
  alreadyHaveAccountPrompt: { en: 'Already have an account?', es: '¿Ya tienes una cuenta?' },
  createAccount: { en: 'Create one', es: 'Crea una' },
  switchToLogin: { en: 'Login', es: 'Iniciar Sesión' },

  // GoldPriceTicker
  goldPriceLabel: { en: 'Gold Price (USD/oz)', es: 'Precio del Oro (USD/oz)' },
  lastHour: { en: 'last hour', es: 'última hora' },
  high24h: { en: '24h High', es: 'Máx 24h' },
  low24h: { en: '24h Low', es: 'Mín 24h' },
  volume24h: { en: '24h Volume', es: 'Volumen 24h' },

  // Balance
  totalBalance: { en: 'Total Balance', es: 'Saldo Total' },

  // TransactionHistory
  transactionHistory: { en: 'Transaction History', es: 'Historial de Transacciones' },
  sent: { en: 'Sent', es: 'Enviado' },
  received: { en: 'Received', es: 'Recibido' },
  toLabel: { en: 'To', es: 'A' },
  fromLabel: { en: 'From', es: 'De' },
  noTransactions: { en: 'No transactions yet.', es: 'Aún no hay transacciones.' },

  // GoldPriceChart
  goldPriceHistory: { en: 'Gold Price History', es: 'Historial del Precio del Oro' },
  
  // UserStats
  continentActivity: { en: 'Continent Activity', es: 'Actividad Continental' },
  totalUsersContinent: { en: 'Total Users (Continent)', es: 'Usuarios Totales (Continente)' },
  
  // GiftBonus
  giftBonusTitle: { en: 'Claim Gift Bonus', es: 'Reclamar Bono de Regalo' },
  giftBonusDesc: { en: 'Enter a valid code to receive free ORO.', es: 'Ingrese un código válido para recibir ORO gratis.' },
  bonusCodeLabel: { en: 'Bonus Code', es: 'Código de Bono' },
  bonusCodePlaceholder: { en: 'Enter code', es: 'Ingrese el código' },
  claiming: { en: 'Claiming...', es: 'Reclamando...' },
  claimBonus: { en: 'Claim Bonus', es: 'Reclamar Bono' },
  bonusClaimedTitle: { en: 'Bonus Claimed!', es: '¡Bono Reclamado!' },
  bonusClaimedDesc: { en: 'You have already claimed your bonus.', es: 'Ya ha reclamado su bono.' },

  // LanguageSwitcher
  languageSelectorTitle: { en: 'Language', es: 'Idioma' },

  // Notifications
  notificationSuccess: { en: 'Transaction successful!', es: '¡Transacción exitosa!' },
  notificationErrorGeneral: { en: 'An unexpected error occurred.', es: 'Ocurrió un error inesperado.' },
  notificationBonusSuccess: { en: 'Bonus claimed successfully!', es: '¡Bono reclamado con éxito!' },
  notificationBonusError: { en: 'Invalid or expired bonus code.', es: 'Código de bono inválido o vencido.' },

  // TransactionForm
  sendOro: { en: 'Send ORO', es: 'Enviar ORO' },
  recipientEmail: { en: 'Recipient Email', es: 'Email del Destinatario' },
  amount: { en: 'Amount', es: 'Cantidad' },
  send: { en: 'Send', es: 'Enviar' },
  recipientEmailPlaceholder: { en: 'recipient@example.com', es: 'destinatario@ejemplo.com' },
  amountPlaceholder: { en: '0.00 ORO', es: '0.00 ORO' },
  sending: { en: 'Sending...', es: 'Enviando...' },
  
  // Confirmation Modal
  confirmTransaction: { en: 'Confirm Transaction', es: 'Confirmar Transacción' },
  confirm: { en: 'Confirm', es: 'Confirmar' },
  cancel: { en: 'Cancel', es: 'Cancelar' },
  transactionDetails: { en: 'Transaction Details', es: 'Detalles de la Transacción' },
  oroToSend: { en: 'ORO to send', es: 'ORO a enviar' },
  confirmTransactionDesc: { en: 'Enter your password to authorize this transaction.', es: 'Ingrese su contraseña para autorizar esta transacción.' },
  to: { en: 'To', es: 'A' },
  youAreSending: { en: 'You are sending', es: 'Estás enviando' },
  passwordToConfirm: { en: 'Password to Confirm', es: 'Contraseña para Confirmar' },

  // Errors
  insufficientBalance: { en: 'Insufficient balance.', es: 'Saldo insuficiente.' },
  invalidRecipient: { en: 'Recipient not found or is the same as sender.', es: 'Destinatario no encontrado o es el mismo que el remitente.' },
  invalidCredentialsError: { en: 'Invalid email or password.', es: 'Correo electrónico o contraseña inválidos.' },
  userExistsError: { en: 'A user with this email already exists.', es: 'Ya existe un usuario con este correo electrónico.' },
  passwordMismatchError: { en: 'Passwords do not match.', es: 'Las contraseñas no coinciden.' },
  passwordPolicyError: { en: 'Password must be at least 8 characters long and contain only letters and numbers.', es: 'La contraseña debe tener al menos 8 caracteres y contener solo letras y números.' },
  passwordRequiredError: { en: 'Password is required to confirm.', es: 'Se requiere la contraseña para confirmar.' },
  incorrectPasswordError: { en: 'Incorrect password.', es: 'Contraseña incorrecta.' },
  invalidAmountError: { en: 'Please enter a valid amount.', es: 'Por favor, ingrese una cantidad válida.' },
};