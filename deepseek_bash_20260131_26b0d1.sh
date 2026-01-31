# Backup database
npm run db:backup

# Restore database
npm run db:restore backup-file.sql

# Backup uploads
tar -czf uploads-backup.tar.gz public/uploads/