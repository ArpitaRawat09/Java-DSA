package ArrayPracticeSet;

public class automorphicNum {
    public static void main(String[] args) {
        
        int num = 13;
        int sq = num * num;
        int tempNum = num;
        int tempSq = sq;

        while (tempNum > 0) {
            if (tempNum % 10 != tempSq % 10) {
                System.out.println(num + " is not an automorphic number");
                return;
            }
            tempNum /= 10;
            tempSq /= 10;

        }
        System.out.println(num + " is an automorphic number");

    }
}
