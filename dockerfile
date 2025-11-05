FROM nginx:latest

# Copiar los archivos de tu sitio web
COPY ./web /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80

# Nginx se inicia automáticamente
CMD ["nginx", "-g", "daemon off;"]