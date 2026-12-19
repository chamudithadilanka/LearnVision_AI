const menuItems = [{
    name: "Home",
    href: "/"
}, {
    name: "Features",
    href: "/features"
}, {
    name: "About",
    href: "/about"
}, {
    name: "Contact",
    href: "/contact"
}];


console.log(menuItems[3].name);
console.log(menuItems[3].href);
console.log(menuItems.length);

const names = menuItems.map(item => item.name);
const links = menuItems.map(item => item.href);

console.log(names);
console.log(links);