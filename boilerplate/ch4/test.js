// This is the method
function mSoftware(){
    sTitle = "<br>Title: </br>" + this.title + "<br>\n";
    nPrice = "<br>Price: </br>" + this,price + "<br>\n";
    sDescription ="<br> Description: </br>" + this.description + "<br>\n";
    document.write(sTitle, nPrice, sDescription);
}

// The object function
function oSWList(title,price,description){
    this.title = title;
    this.price = "$"+price;
    this.description = description;
    this.mSoftware = mSoftware
}

// Create instances of the objects
accounts = new oSWList("The Millennium Accountant", 100, "A handy software to manage finacne of an organization");

imports = new oSWList("The Import Manager", 200, "A software to managr your import processes");

demo = new oSWList("Demo Creator", 300, "Create professional videos of your products");

// And print them
accounts.mSoftware();
imports.mSoftware();
demo.mSoftware();