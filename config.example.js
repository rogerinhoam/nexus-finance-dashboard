/**
 * Configuração opcional de integração com Supabase.
 *
 * Para conectar ao seu próprio banco Supabase:
 * 1. Copie este arquivo para "config.js" na raiz do projeto.
 * 2. Preencha "supabaseUrl" e "supabaseAnonKey" com as credenciais públicas do seu projeto.
 * 3. Inclua <script src="./config.js"></script> antes do script principal no index.html.
 *
 * Se permanecer em branco ou ausente, o NExuS Finance Dashboard inicia
 * automaticamente no Modo Demonstração com persistência local (localStorage).
 */
window.NEXUS_CONFIG = {
    supabaseUrl: '',
    supabaseAnonKey: ''
};
