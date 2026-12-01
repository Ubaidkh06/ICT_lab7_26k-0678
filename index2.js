var city = "Karachi";
var age = 20;
var large_num = 100000000000000000000000000000000000n;
var hosteler = false;
var no_value;
var null_val = null;
var unique_id = Symbol("id");

console.log("city = " + city + " | type = " + typeof(city));
console.log("age = " + age + " | type = " + typeof(age));
console.log("Large number = " + large_num + " | type = " + typeof(large_num));
console.log("hosteler = " + hosteler + " | type = " + typeof(hosteler));
console.log("nothing = " + no_value + " | type = " + typeof(no_value));
console.log("null value = " + null_val + " | type = " + typeof(null_val));
console.log("symbol = " + String(unique_id) + " | type = " + typeof(unique_id));

// null is shown as object rather than null. it is a very old issue that hasent been fixed because changing it would break already existing websites

