birthday suprise 
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Happy Birthday Shazii ❤️</title>

<style>
*{margin:0;padding:0;box-sizing:border-box}
body{
background:#000;
font-family:Arial,sans-serif;
color:#fff;
text-align:center;
overflow-x:hidden;
}
h1{
margin-top:40px;
color:gold;
font-size:42px;
text-shadow:0 0 20px gold;
}
p{
font-size:20px;
line-height:34px;
padding:20px;
}
img{
width:300px;
max-width:90%;
border:4px solid gold;
border-radius:20px;
margin:30px auto;
display:block;
box-shadow:0 0 20px gold;
}
.heart{
position:fixed;
bottom:-20px;
animation:float 6s linear infinite;
}
@keyframes float{
0%{transform:translateY(0)}
100%{transform:translateY(-110vh)}
}
</style>
</head>

<body>

<h1>🎂 Happy Birthday Shazii 🖤</h1>

<img src="cat.jpg">

<p>

Happy Birthday to the most special person in my life. ❤️

Even though we are miles away...

My heart has always been with you.

I pray Allah blesses you with happiness, success and endless smiles.

Thank you for making my life beautiful.

Forever Yours...

🖤 Churail 🖤

</p>

<img src="couple.jpg"><script>
function heart(){
let h=document.createElement("div");
h.className="heart";
h.innerHTML="🤍";
h.style.left=Math.random()*100+"vw";
h.style.fontSize=(20+Math.random()*20)+"px";
document.body.appendChild(h);

setTimeout(()=>{
h.remove();
},6000);
}
setInterval(heart,300);
</script>

</body>
</html>
