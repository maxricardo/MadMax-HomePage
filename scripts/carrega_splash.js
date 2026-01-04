function carrega_splash(url_do_splash, width, height, resize)
{
  window.open(url_do_splash,'_blank',"toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=yes,resizable=" + nvl(resize,"no") + ",copyhistory=no,width=" + nvl(width,650) + ",height=" + nvl(height,300));
}
