window.onload = function(){

			String.prototype.replaceAt = function(index, replacement) {
				if (index >= this.length) {
					return this.valueOf();
				}

				return this.substring(0, index) + replacement + this.substring(index + 1);
			}

			var screen = document.getElementById('screen');
			var screenValue = '';

			var btn7 = document.getElementById('7');
			var btn8 = document.getElementById('8');
			var btn9 = document.getElementById('9');
			var divide = document.getElementById('/');
			var percent = document.getElementById('percent');
			var btn4 = document.getElementById('4');
			var btn5 = document.getElementById('5');
			var btn6 = document.getElementById('6');
			var multiply = document.getElementById('*');
			var reciprocal = document.getElementById('1/x');
			var btn1 = document.getElementById('1');
			var btn2 = document.getElementById('2');
			var btn3 = document.getElementById('3');
			var subtract = document.getElementById('-');
			var equal = document.getElementById('equal');
			var btn0 = document.getElementById('btn0');
			var point = document.getElementById('.');
			var add = document.getElementById('+');
			var clear = document.getElementById('C');
			var backspace = document.getElementById('backspace');
			var power = document.getElementById('power');
			var sqrt = document.getElementById('sqrt');
			var brkt1 = document.getElementById('(');
			var brkt2 = document.getElementById(')');
			var factorial = document.getElementById('factorial');


			document.onkeydown = function(e){
				//alert(e.keyCode);
				if ((e.keyCode == 96) || (!e.shiftKey && e.keyCode == 48)) {
					btn0.click();
				}
				if ((e.keyCode == 97) || (!e.shiftKey && e.keyCode == 49)) {
					btn1.click();
				}
				if ((e.keyCode == 98) || (!e.shiftKey && e.keyCode == 50)) {
					btn2.click();
				}
				if ((e.keyCode == 99) || (!e.shiftKey && e.keyCode == 51)) {
					btn3.click();
				}
				if ((e.keyCode == 100) || (!e.shiftKey && e.keyCode == 52)) {
					btn4.click();
				}
				if ((e.keyCode == 101) || (!e.shiftKey && e.keyCode == 53)) {
					btn5.click();
				}
				if ((e.keyCode == 102) || (!e.shiftKey && e.keyCode == 54)) {
					btn6.click();
				}
				if ((e.keyCode == 103) || (!e.shiftKey && e.keyCode == 55)) {
					btn7.click();
				}
				if ((e.keyCode == 104) || (!e.shiftKey && e.keyCode == 56)) {
					btn8.click();
				}
				if ((e.keyCode == 105) || (!e.shiftKey && e.keyCode == 57)) {
					btn9.click();
				}
				if (e.shiftKey && e.keyCode == 57) {
					brkt1.click();
				}
				if (e.shiftKey && e.keyCode == 48) {
					brkt2.click();
				}
				if (e.keyCode == 53){
					percent.click();
				}
				if (e.keyCode == 67) {
					clear.click();
				}
				if (e.keyCode == 8) {
					backspace.click();
				}
				if ((e.shiftKey && e.keyCode == 187) || (e.keyCode == 107)) {
					add.click();
				}
				if ((!e.shiftKey && e.keyCode == 189) || (e.keyCode == 109)) {
					subtract.click();
				}
				if ((e.shiftKey && e.keyCode == 56) || (e.keyCode == 106)) {
					multiply.click();
				}
				if ((!e.shiftKey && e.keyCode == 191) || (e.keyCode == 111)) {
					divide.click();
				}
				if (e.shiftKey && e.keyCode == 54) {
					power.click();
				}
				if (e.shiftKey && e.keyCode == 49) {
					factorial.click();
				}
				if ((!e.shiftKey && e.keyCode == 190) || (e.keyCode == 110)) {
					point.click();
				}
				if ((!e.shiftKey && e.keyCode == 187) || (e.keyCode == 13)) {
					equal.click();
				}
				
			};

			btn1.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn1.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn2.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn2.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn3.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn3.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn4.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn4.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn5.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn5.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn6.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn6.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn7.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn7.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn8.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn8.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn9.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+btn9.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			btn0.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "!") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"0";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};

			add.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+add.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			subtract.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+subtract.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			multiply.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "(" || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+multiply.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			divide.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "(" || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+divide.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			point.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == ")" || 
					screen.innerHTML[length] == "!" || 
					screen.innerHTML[length] == ".") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+point.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			percent.onclick = function(){
				/*var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}
				
				screen.innerHTML = screenValue+"%";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);*/
			};

			backspace.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (length == 0 || screen.innerHTML == "Error") {
					screen.innerHTML = "0";
					screenValue = "";
				}
				else{
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}
			};
			power.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "%" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "(" || 
					screen.innerHTML[length] == "^") {

					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"^";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			square.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "(" || 
					screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"^2";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			cube.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "(" || 
					screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"^3";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			sqrt.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == ")") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"sqrt(";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			cbrt.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == ")") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"cbrt(";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			brkt1.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == ".") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+brkt1.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			brkt2.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "(" ||
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "^") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+brkt2.id;
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			reciprocal.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == ".") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"1/";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};
			factorial.onclick = function(){
				var length = screen.innerHTML.length-1;
				if (screen.innerHTML[length] == "(" ||
					screen.innerHTML[length] == ")" || 
					screen.innerHTML[length] == "+" || 
					screen.innerHTML[length] == "-" || 
					screen.innerHTML[length] == "*" || 
					screen.innerHTML[length] == "/" || 
					screen.innerHTML[length] == "." || 
					screen.innerHTML[length] == "^") {
					screen.innerHTML = screen.innerHTML.substring(0,length);
					screenValue = screen.innerHTML;
				}

				screen.innerHTML = screenValue+"!";
				screenValue = screen.innerHTML;
				screen.scrollTo(99999999,0);
			};

			equal.onclick = async function(){
				/*plusNum = [];
				plusIndex1 = [];
				plusIndex2 = [];
				plusCount1 = 0;
				plusCount2 = 0;
				plusSum = 0;

				await execution();
				screen.innerHTML = mySum.replaceAll(" ","");*/

				screen.innerHTML = screen.innerHTML.replaceAll("^","**");
				screen.innerHTML = screen.innerHTML.replaceAll("sqrt","Math.sqrt");
				screen.innerHTML = screen.innerHTML.replaceAll("cbrt","Math.cbrt");

				var b1 = 0, b2 = 0, factrl;
				for(var i=0; i<=screen.innerHTML.length-1; i++){
					if (screen.innerHTML[i] == "(") {
						b1++;
					}
					if (screen.innerHTML[i] == ")") {
						b2++;
					}
					if (screen.innerHTML[i] >= 0 && screen.innerHTML[i] <= 9 && screen.innerHTML[i+1] == "(") {
						screen.innerHTML = screen.innerHTML.replaceAt(i+1,'*(');
					}
					if (screen.innerHTML[i+1] >= 0 && screen.innerHTML[i+1] <= 9 && screen.innerHTML[i] == ")") {
						screen.innerHTML = screen.innerHTML.replaceAt(i,')*');
					}
					if (screen.innerHTML[i] == "!") {
						var ans = 1;
						screen.innerHTML = " " + screen.innerHTML + " ";

						for(var j=i; j>=0; j--){
							var a = screen.innerHTML;
							if (a[j]=="("||a[j]==")"||a[j]=="+"||a[j]=="-"||a[j]=="*"||a[j]=="/"||a[j]==" ") {
								factrl = screen.innerHTML.substring(i+1,j+1);
								for(var k=1; k<=factrl; k++){
									ans*=k;
								}
								screen.innerHTML = screen.innerHTML.replace(factrl+"!",ans);
							}
						}

						screen.innerHTML = screen.innerHTML.replaceAll(" ","");
					}
				}
				if (b1 > b2) {
					for(var k=1; k<=b1-b2; k++){
						screen.innerHTML += ")";
					}
				}
				else if(b2 > b1){
					for(var k=1; k<=b2-b1; k++){
						screen.innerHTML = "("+screen.innerHTML;
					}
				}

				try{
					screen.innerHTML = eval(screen.innerHTML);
				}
				catch(e){
					console.log(e);
					screen.innerHTML = "Error";
				}
				
				if (screen.innerHTML.match('NaN') || 
					screen.innerHTML.match('undefined') || 
					screen.innerHTML.match('function') || 
					screen.innerHTML.match('Infinity')) {
					screen.innerHTML = "Error";
				}
				screenValue = "";
				screen.scrollTo(0,0);
			};

			clear.onclick = function(){
				plusNum = [];
				plusIndex1 = [];
				plusIndex2 = [];
				plusCount1 = 0;
				plusCount2 = 0;
				plusSum = 0;
				
				screen.innerHTML = '0';
				screenValue = "";
			};

		};