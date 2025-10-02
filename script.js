let counter = document.getElementById('count').innerHTML = 0;

function asc(num) {
    counter += num;
    document.getElementById('count').innerHTML = counter;
}