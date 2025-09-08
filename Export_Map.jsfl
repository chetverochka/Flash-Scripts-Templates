var scriptPath = FLfile.uriToPlatformPath(fl.scriptURI);
var scriptPathEnd = scriptPath.lastIndexOf("\\");
scriptPath = scriptPath.slice(0, scriptPathEnd + 1);
fl.runScript(FLfile.platformPathToURI(scriptPath + "3rdparty/JSON.jsfl"));

var dom = fl.getDocumentDOM();
var lib = dom.library;

var allItems = doc.getTimeline().layers[0].frames[0].elements;

var objects = [];
var idLib = [
	{ key: "GameObject", id: 0}
];

// Filtration of GameObjects
for(var i = 0; i < allItems.length; i++)
{
	var item = allItems[i];
	// should be a symbol (like "prefab")
	if (item.elementType !== "instance")
	{
		continue;
	}

	var libName = item.libraryItem.name;
	var containsInLib = false;
	
	// has id
	for(var j = 0; j < idLib.length; j++)
	{
		var key = idLib[j].key;
		if (key === null)
			continue;
		if (key === libName)
		{
			containsInLib = true;
			break;
		}
	}
	

	if (containsInLib)
	{
		objects.push(item);
	}
}

// Generate json
var objectsData = [];

for(var i = 0; i < objects.length; i++)
{
	var object = objects[i];	
	var data = {
		id: 0,
		pos: [object.x, object.y],
		rotation: object.rotation,
		zLayer: object.depth
	};
	objectsData.push(data);
}


fl.trace("Flash symbols: " + String(allItems.length) + " | Game objects: " + String(objects.length));
fl.trace(JSON.stringify(objectsData));

























