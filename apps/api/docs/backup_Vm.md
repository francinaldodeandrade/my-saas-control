# Abra o PowerShell do Windows e execute:
wsl --list --verbose

# Instalar um script
/home/leila/my_saas-dev/saas-dev/backup-saasdev-wsl.sh

# Da permissão ao arquivo
cd ~/my_saas-dev/saas-dev

chmod +x backup-saasdev-wsl.sh

# Montar o diretório
<!-- descubra seu nome de usuário do Windows: -->
ls /mnt/c/Users

<!-- Depois execute, substituindo SEU_USUARIO pelo nome correto: -->
bash backup-saasdev-wsl.sh \
  "/mnt/c/Users/leila/Documents/SaaS-Dev-Backup"