FROM nginx:alpine
LABEL Name=intar Version=0.0.1
COPY . /usr/share/nginx/html
EXPOSE 80
