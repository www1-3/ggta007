// src/game.js
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

let player;
let cursors;

function preload() {
    // Lade die Assets (z.B. das Autosprite)
    this.load.image('car', 'assets/car.png');
}

function create() {
    player = this.physics.add.sprite(400, 300, 'car');
    player.setCollideWorldBounds(true);
    
    cursors = this.input.keyboard.createCursorKeys();
}

function update() {
    player.setVelocity(0);

    if (cursors.left.isDown) {
        player.setVelocityX(-160);
    }
    else if (cursors.right.isDown) {
        player.setVelocityX(160);
    }

    if (cursors.up.isDown) {
        player.setVelocityY(-160);
    }
    else if (cursors.down.isDown) {
        player.setVelocityY(160);
    }
}

const game = new Phaser.Game(config);
