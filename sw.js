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
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const client of list) if('focus' in client) {client.focus();client.navigate(url);return;}
    return clients.openWindow(url);
  }));
});
