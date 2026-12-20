var mySum;
/*var mySumX;
var mySum = " 0" + mySumX + " ";*/
var index;

var plusNum = [],
	plusIndex1 = [],
	plusIndex2 = [];
var	plusCount1 = 0,
	plusCount2 = 0;
var plusSum = 0;

var num1 = "",
    num2 = "";

async function priority(sign, idx) {

	if (sign == "^") {

	   var n1idx, n2idx;

	   //getting num1...
	   for (var i = idx - 1; i >= 0; i--) {
	       if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	           n1idx = i;
	           break;
	       }
	   }
	   num1 = mySum.substring(n1idx+1,idx);

	   //getting num2...
	   for (var i = idx + 1; i <= mySum.length - 1; i++) {
	       if (mySum[i] == "+" || (mySum[i] == "-" && i != idx+1) || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	           n2idx = i;
	           break;
	       }
	   }
	   num2 = mySum.substring(idx+1,n2idx);

	   //calculation
	   var ans = Math.pow(parseFloat(num1),parseFloat(num2));
	   mySum = mySum.replace(num1+sign+num2,ans);
	   num1 = "";
	   num2 = "";
	}

    else if (sign == "/") {

    	var proceed = false;

    	for(var a=0; a<=mySum.length-1; a++){
    		if (mySum[a] == "^") {
    			proceed = false;
    			await priority(mySum[a],a);
    			break;
    		}
    		else{
    			proceed = true;
    		}
    	}

        if (proceed) {

        	var n1idx, n2idx;

	        //getting num1...
	        for (var i = idx - 1; i >= 0; i--) {
	            if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	                n1idx = i;
	                break;
	            }
	        }
	        num1 = mySum.substring(n1idx+1,idx);

	        //getting num2...
	        for (var i = idx + 1; i <= mySum.length - 1; i++) {
	            if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	                n2idx = i;
	                break;
	            }
	        }
	        num2 = mySum.substring(idx+1,n2idx);

	        //calculation
	        var ans = parseFloat(num1)/parseFloat(num2);
	        mySum = mySum.replace(num1+sign+num2,ans);
	        num1 = "";
	        num2 = "";

        }

    } // if sign

    else if (sign == "*") {
    	var proceed = false;

    	for(var a=0; a<=mySum.length-1; a++){
    		if (mySum[a] == "^" || mySum[a] == "/") {
    			proceed = false;
    			await priority(mySum[a],a);
    			break;
    		}
    		else{
    			proceed = true;
    		}
    	}

    	if (proceed) {

    		var n1idx, n2idx;

	        //getting num1...
	        for (var i = idx - 1; i >= 0; i--) {
	            if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	                n1idx = i;
	                break;
	            }
	        }
	        num1 = mySum.substring(n1idx+1,idx);

	        //getting num2...
	        for (var i = idx + 1; i <= mySum.length - 1; i++) {
	            if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	                n2idx = i;
	                break;
	            }
	        }
	       	num2 = mySum.substring(idx+1,n2idx);

	        //calculation
	        var ans = parseFloat(num1)*parseFloat(num2);
	        mySum = mySum.replace(num1+sign+num2,ans);
	        num1 = "";
	        num2 = "";

    	} 

    } // if sign

    else if (sign == "+") {

    	var proceed = false;

    	for(var b=0; b<=mySum.length-1; b++){
    		if (mySum[b] == "^" || mySum[b] == "/" || mySum[b] == "*") {
    			proceed = false;
    			await priority(mySum[b],b);
    			break;
    		}
    		else{
    			proceed = true;
    		}
    	}

    	if (proceed) {

    		if ((mySum[1] >= 0 && mySum[1] <= 9) || (mySum[1] == ".")) {
    			mySum = mySum.replaceAll(" ","");
    			mySum = " +" + mySum + " ";
    			//alert(mySum);
    		}
    		if (plusCount1 == 0) {
    			for(var d=0; d<=mySum.length-1; d++){
	    			if (mySum[d] == "+") {
	    				plusIndex1[plusCount1] = d;
	    				plusCount1++;
	    			}
	    		}
    		}

    		if (plusCount2 == 0) {
    			for(var e=0; e<=plusIndex1.length-1; e++){
	    			for(var f=plusIndex1[e]+1; f<=mySum.length-1; f++){
		    			if (mySum[f] == "+" || mySum[f] == "-" || mySum[f] == " ") {
		    				plusIndex2[plusCount2] = f;
							plusCount2++;
							break;
		    			}
		    		}
	    		}
    		}


    		for(var g=0; g<=plusIndex1.length-1; g++){
    			plusNum[g] = "";
    			for(var h=plusIndex1[g]+1; h<=plusIndex2[g]-1; h++){
    				plusNum[g] += mySum[h];
    			}
    		}
			
			for(var k=0; k<=plusNum.length-1; k++){
				plusSum += parseFloat(plusNum[k]);
				mySum = mySum.replace("+"+plusNum[k],"");
			}
			mySum = mySum.replace(" ","");
			mySum = " "+plusSum+mySum+" ";

    	}
	} // if sign

    else if (sign == "-") {

    	var proceed = false;

    	for(var c=0; c<=mySum.length-1; c++){
    		if (mySum[c] == "^" || mySum[c] == "/" || mySum[c] == "*" || mySum[c] == "+") {
    			proceed = false;
    			await priority(mySum[c],c);
    			break;
    		}
    		else{
    			proceed = true;
    		}
    	}

    	if (proceed) {

    		var n1idx, n2idx;

	        //getting num1...
	        for (var i = idx - 1; i >= 0; i--) {
	            if ((mySum[i] == "+") || (mySum[i] == "-" && i != 1) || (mySum[i] == "*") || (mySum[i] == "/") || (mySum[i] == " ")) {
	                n1idx = i;
	                break;
	            }
	        }
	        num1 = mySum.substring(n1idx+1,idx);

	        //getting num2...
	        for (var i = idx + 1; i <= mySum.length - 1; i++) {
	            if (mySum[i] == "+" || mySum[i] == "-" || mySum[i] == "*" || mySum[i] == "/" || mySum[i] == " ") {
	                n2idx = i;
	                break;
	            }
	        }
	        num2 = mySum.substring(idx+1,n2idx);

	        //calculation
	        var ans = parseFloat(num1)-parseFloat(num2);
	        mySum = mySum.replace(num1+sign+num2,ans);
	        num1 = "";
	        num2 = "";

    	} 

    } // if sign

    else {
    	//alert("Invalid sign input");
    }
}

async function execution() {
	mySum = " " + document.getElementById('screen').innerHTML + " ";
	mySum = mySum.replaceAll("%","/100");

    for(var x=1; x<=mySum.length-2; x++){

    	for (var z = 1; z <= mySum.length-2; z++) {

	        if ((parseFloat(mySum[z]) >= 0 && parseFloat(mySum[z]) <= 9) || (mySum[z] == ".") || (mySum[z] == "-" && z == 1)) {
	            // continue;
	        } else {
	        	//operator found

	            index = z;
	            await priority(mySum[index], index);
	            break;
	        }
	    }
    }
    //alert(mySum);
}