var jumlahAngkot = 15;

for (var noAngkot = 1; noAngkot <= jumlahAngkot; noAngkot++){
    if(noAngkot <= 5){
        // Angkot no 1 sampai 5 tersedia
        console.log('Angkot no ' + noAngkot + ' tersedia');
    } else if (noAngkot === 6 || noAngkot === 9) {
        // Angkot no 6 dan 9 sedang service
        console.log('Angkot no ' + noAngkot + ' sedang service');
    } else {
        // selain 1-5 dan 6, 9, lainnya tidak tersedia (rusak)
        console.log('Angkot no ' + noAngkot + ' tidak tersedia');
    }
}
