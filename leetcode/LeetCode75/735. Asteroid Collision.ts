// https://leetcode.com/problems/asteroid-collision/?envType=study-plan-v2&envId=leetcode-75
function asteroidCollision(asteroids: number[]): number[] {
    const stack: number[] = [];
    for (let i = 0; i < asteroids.length; i++) {
        let alive = true;
        while (alive && stack.length > 0 && asteroids[i] < 0 && stack.at(-1)! > 0) {
            const top = Math.abs(asteroids[i]);
            const size = Math.abs(stack.at(-1)!);
            if (top > size) {
                stack.pop();
            } else if (top === size) {
                stack.pop();
                alive = false;
            } else {
                alive = false;
            }
        }
        if (alive) stack.push(asteroids[i]);
    }
    return stack;
}

// Input: asteroids = [3,5,-6,2,-1,4]​​​​​​​ Output: [-6,2,4]
