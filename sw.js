self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('push',event=>{
  let data={title:'Кто на связи',body:'Новое событие в чате',url:'/'};
  try { data={...data,...event.data.json()}; } catch {}
  event.waitUntil(self.registration.showNotification(data.title,{
    body:data.body,icon:'/heart.svg',badge:'/heart.svg',tag:data.tag||'kns-chat',
    renotify:true,data:{url:data.url||'/'}
  }));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const url=new URL(event.notification.data?.url||'/',self.location.origin).href;
  if(new URL(url).origin===self.location.origin) event.waitUntil(clients.openWindow(url));
});
