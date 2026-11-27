public class qViaArray {
    static class Queue {
        int[] arr;
        int front, rear, size, capacity;

        Queue(int capacity) {
            this.capacity = capacity;
            this.arr = new int[capacity];
            this.front = 0;
            this.rear = -1;
            this.size = 0;
        }

        boolean offer(int val) { //enqueue /offer/add
            if (this.size == this.capacity) {
                System.out.println("Queue is fulll");
                return false;
            }
            this.rear++;
            this.arr[this.rear] = val;
            this.size++;
            return true;
        }

        int poll() { //dequeue / poll/remove
            if (this.size == 0) {
                System.out.println("Queue is Empty-----");
                return -1;
            }
            int removed = this.arr[this.front];
            this.front++;
            this.size--;
            return removed;
        }

        void printQueue() {
            if (this.size == 0) {
                System.out.println("Queue is Empty.....");
                return;
            }

            for (int i = this.front; i <= this.rear; i++) {
                System.out.print(this.arr[i] + "-> ");
            }
            System.out.println("null (Rear)");
        }

    }

    public static void main(String[] args) {
        Queue obj = new Queue(5);

        obj.offer(10);
        obj.offer(20);
        obj.offer(30);
        obj.offer(40);
        obj.offer(50);
        obj.printQueue();

        // obj.offer(60);

        System.out.println("Polled : " + obj.poll());
        obj.printQueue();


    }
}
