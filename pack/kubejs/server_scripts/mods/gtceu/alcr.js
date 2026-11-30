ServerEvents.recipes(event => {
    event.forEachRecipe({ type: 'gtceu:large_chemical_reactor' }, recipe => {
        let newId = String(recipe.getId()) + '_mega';
        let json = recipe.json.deepCopy();
        json.addProperty('type', 'gtceu:mega_chemical_reactor');
        json.addProperty('category', 'gtceu:mega_chemical_reactor');

        if (recipe.json.has('duration')) {
            let d = recipe.json.get('duration').getAsInt();
            json.addProperty('duration', Math.max(Math.floor(d / 2), 1));
        }

        let r = event.custom(json);
        if (typeof r.id === 'function') r.id(newId);
        else r.id = newId;
    });
});