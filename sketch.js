// setup() is called once at page-load
function setup() {
    createCanvas(1000,1000);
}

// draw() is called 60 times per second
function draw() {
    let hr = hour() % 12;
    let min = minute();
    let sec = second();

    // Colors
    let centerColor = color(255, 190, 11); 
    let hourColor = color(251, 86, 7);        
    let minuteColor = color(255, 50, 110);
    let secondColor = color(255, 0, 0);
    let backgroundColor = color(255);

    background(backgroundColor);
    
    // Center
    let centerX = width / 2;
    let centerY = height / 2;
    
    // Radii
    let hourRadius = 250;    
    let minuteRadius = 130;
    let secondRadius = 50;
    
    // Angles
    let hourAngle = ((hr + min/60 + sec/3600) / 12) * TWO_PI - HALF_PI;
    let minuteAngle = hourAngle + ((min + sec/60) / 60) * TWO_PI;
    let secondAngle = minuteAngle + (sec / 60) * TWO_PI;
    
    // Hour circle position
    let hourX = centerX + hourRadius * cos(hourAngle);
    let hourY = centerY + hourRadius * sin(hourAngle);
    
    // Minute circle position
    let minuteX = hourX + minuteRadius * cos(minuteAngle);
    let minuteY = hourY + minuteRadius * sin(minuteAngle);
    
    // Second circle position
    let secondX = minuteX + secondRadius * cos(secondAngle);
    let secondY = minuteY + secondRadius * sin(secondAngle);
    

    strokeWeight(1);
    
    //  Hour Orbit pat
    fill(red(centerColor), green(centerColor), blue(centerColor), 25);
    stroke(centerColor);
    ellipse(centerX, centerY, hourRadius * 2, hourRadius * 2);
    
    // Minute Orbit path
    fill(red(hourColor), green(hourColor), blue(hourColor), 25);
    stroke(hourColor);
    ellipse(hourX, hourY, minuteRadius * 2, minuteRadius * 2);
    
    // Second Orbit path
    fill(red(minuteColor), green(minuteColor), blue(minuteColor), 25);
    stroke(minuteColor);
    ellipse(minuteX, minuteY, secondRadius * 2, secondRadius * 2);
    
    // Connecting lines
    strokeWeight(1);
    
    // Center to Hour line
    stroke(centerColor);
    line(centerX, centerY, hourX, hourY);
    
    // Hour to Minute line
    stroke(hourColor);
    line(hourX, hourY, minuteX, minuteY);
    
    // Minute to Second line
    stroke(minuteColor);
    line(minuteX, minuteY, secondX, secondY);
    
    // Circles
    noStroke();
    
    // Center circle
    fill(centerColor);
    ellipse(centerX, centerY, 10, 10);
    
    // Hour circle
    fill(hourColor);
    ellipse(hourX, hourY, 10, 10);
    
    // Minute circle
    fill(minuteColor);
    ellipse(minuteX, minuteY, 10, 10);
    
    // Second circle
    fill(secondColor);
    ellipse(secondX, secondY, 10, 10);
}