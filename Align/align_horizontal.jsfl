var doc = fl.getDocumentDOM();
var lib = doc.library;

var selection = doc.selection;

var x = 0;
var y = 0;

var gap = Number(prompt("Gap: ", "0"));

for(var i = 0; i < selection.length; i++)
{
	var item = selection[i];
	
	item.x = x + item.width/2;
	item.y = y;	
	
	x += item.width + gap;
}