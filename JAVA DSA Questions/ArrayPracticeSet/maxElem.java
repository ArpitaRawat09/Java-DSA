package ArrayPracticeSet;

public class maxElem {
    public static void main(String[] args) {

        int[] arr = { 10, 45, 7, 89, 23, 67 };

        int max = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
        }

        System.out.println("Maximum element is: " + max);
    }

}
