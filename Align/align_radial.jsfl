var doc = fl.getDocumentDOM();
var lib = doc.library;

var selection = doc.selection;
var selCount = selection.length;

if (selCount > 0)
{
	var gap = 360 / selCount;
	var radius = Number(prompt("Radius: ", "20"));
	
	for(var i = 0; i < selCount; i++)
	{
		var item = selection[i];
		if (item.elementType !== "instance")
			continue;
		
		var angle = i * gap;
		var angleRad = angle * Math.PI / 180;
		
		var offSetX = 0;
		var offSetY = 0;

		var posX = offSetX + Math.cos(angleRad) * radius;
		var posY = offSetY + Math.sin(angleRad) * radius;
		
		item.x = posX;
		item.y = posY;
		item.rotation = angle;
	}
}