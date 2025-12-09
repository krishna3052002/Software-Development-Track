var friends=["hero", "Alom", 5, "Sakib"];
console.log(friends);
console.log(friends.length);
friends.unshift("Krishna");
friends.pop();
friends.shift();
console.log(friends);
for(var i =0;i<friends.length;i++)
{
    console.log(i);
    console.log(friends[i]);
}