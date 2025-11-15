export function setItem (key, value) {
    try{
        window.localStorage.setItem(key, JSON.stringify(value));
    }
    catch (error) {
        console.error(error);
    }
}
export function getItem (key) {
    try {
        const content = window.localStorage.getItem(key);
        return content ? JSON.parse(content) : undefined;
    } catch (error) {
        console.error(error);
    }
}