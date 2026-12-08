import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
public class Main {
          static class Review {
        private int id;
        private String customerName;
        private String email;
        private String productName;
        private int rating;
        private String description;
        private String date;

        public Review(int id, String customerName, String email,
                      String productName, int rating, String description, String date) {
            this.id = id;
            this.customerName = customerName;
            this.email = email;
            this.productName = productName;
            this.rating = rating;
            this.description = description;
            this.date = date;
        }

        public int getId() {
            return id;
        }

        public String getCustomerName() {
            return customerName;
        }

        public String getEmail() {
            return email;
        }

        public String getProductName() {
            return productName;
        }

        public int getRating() {
            return rating;
        }

        public String getDescription() {
            return description;
        }

        public String getDate() {
            return date;
        }

        public void display() {
            System.out.println("ID       : " + id);
            System.out.println("Customer : " + customerName + " (" + email + ")");
            System.out.println("Product  : " + productName);
            System.out.println("Rating   : " + rating + " / 5");
            System.out.println("Date     : " + date);
            System.out.println("Comment  : " + description);
            System.out.println("----------------------------------------");
        }
    }

    static class ReviewManager {

        private static final String FILE_NAME = "reviews.txt";

        private ArrayList<Review> reviews;

        private int nextId;

        public ReviewManager() {
            reviews = new ArrayList<Review>();
            nextId = 1;
            loadFromFile();
        }

        private void loadFromFile() {
            File file = new File(FILE_NAME);

            if (!file.exists()) {
                addSampleReviews();
                return;
            }

            try {
                List<String> lines = Files.readAllLines(Paths.get(FILE_NAME));
                for (String line : lines) {
                    String[] parts = line.split("\\|");
                    if (parts.length == 7) {
                        int id = Integer.parseInt(parts[0]);
                        int rating = Integer.parseInt(parts[4]);
                        reviews.add(new Review(id, parts[1], parts[2], parts[3],
                                               rating, parts[5], parts[6]));
                        if (id >= nextId) {
                            nextId = id + 1;
                        }
                    }
                }
            } catch (IOException | NumberFormatException e) {
                System.out.println("Could not load saved reviews: " + e.getMessage());
            }
        }

        private void saveToFile() {
            List<String> lines = new ArrayList<String>();
            for (Review r : reviews) {
                lines.add(r.getId() + "|" + clean(r.getCustomerName()) + "|"
                          + clean(r.getEmail()) + "|" + clean(r.getProductName()) + "|"
                          + r.getRating() + "|" + clean(r.getDescription()) + "|"
                          + r.getDate());
            }
            try {
                Files.write(Paths.get(FILE_NAME), lines);
            } catch (IOException e) {
                System.out.println("Could not save reviews: " + e.getMessage());
            }
        }

        private String clean(String text) {
            return text.replace("|", "/");
        }

        private void addSampleReviews() {
            addReview("Priya Nair", "priya@example.com", "Wireless Headphones",
                      5, "Very clear sound and comfortable.");
            addReview("Rohan Verma", "rohan@example.com", "Java Programming Course",
                      4, "Good examples for beginners.");
        }

        public void addReview(String customerName, String email, String productName,
                              int rating, String description) {
            String today = LocalDate.now().toString();
            Review review = new Review(nextId, customerName, email,
                                       productName, rating, description, today);
            reviews.add(review);
            nextId++;
            saveToFile();
        }

        public ArrayList<Review> getAllReviews() {
            return reviews;
        }

        public boolean deleteReview(int id) {
            for (int i = 0; i < reviews.size(); i++) {
                if (reviews.get(i).getId() == id) {
                    reviews.remove(i);
                    saveToFile();
                    return true;
                }
            }
            return false;
        }

        public int getTotalReviews() {
            return reviews.size();
        }

        public double getAverageRating() {
            if (reviews.size() == 0) {
                return 0.0;
            }

            int total = 0;
            for (int i = 0; i < reviews.size(); i++) {
                total = total + reviews.get(i).getRating();
            }
            return (double) total / reviews.size();
        }
    }

    static class ReviewMenu {

        private Scanner scanner;
        private ReviewManager manager;

        public ReviewMenu(ReviewManager manager) {
            this.manager = manager;
            this.scanner = new Scanner(System.in);
        }

        public void start() {
            System.out.println("=============================================");
            System.out.println("        REVIEW MANAGEMENT SYSTEM");
            System.out.println("=============================================");

            boolean running = true;

            while (running) {
                showMenu();
                String choice = scanner.nextLine().trim();

                if (choice.equals("1")) {
                    addReview();
                } else if (choice.equals("2")) {
                    viewReviews();
                } else if (choice.equals("3")) {
                    deleteReview();
                } else if (choice.equals("4")) {
                    showAdminSummary();
                } else if (choice.equals("5")) {
                    running = false;
                    System.out.println("Goodbye!");
                } else {
                    System.out.println("Invalid choice. Please enter 1 to 5.");
                }
            }

            scanner.close();
        }

        private void showMenu() {
            System.out.println();
            System.out.println("1. Add Review");
            System.out.println("2. View All Reviews");
            System.out.println("3. Delete Review");
            System.out.println("4. Admin Summary");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");
        }

        private void addReview() {
            System.out.print("Customer Name: ");
            String name = scanner.nextLine().trim();

            System.out.print("Email Address: ");
            String email = scanner.nextLine().trim();

            System.out.print("Product or Service Name: ");
            String product = scanner.nextLine().trim();

            int rating = askForRating();

            System.out.print("Review Description: ");
            String description = scanner.nextLine().trim();

            if (name.isEmpty() || email.isEmpty() || product.isEmpty() || description.isEmpty()) {
                System.out.println("All fields are required. Review was not saved.");
                return;
            }

            manager.addReview(name, email, product, rating, description);
            System.out.println("Review submitted successfully!");
        }

        private int askForRating() {
            while (true) {
                System.out.print("Star Rating (1 to 5): ");
                String text = scanner.nextLine().trim();
                try {
                    int rating = Integer.parseInt(text);
                    if (rating >= 1 && rating <= 5) {
                        return rating;
                    }
                    System.out.println("Rating must be between 1 and 5.");
                } catch (NumberFormatException e) {
                    System.out.println("Please enter a number from 1 to 5.");
                }
            }
        }

        private void viewReviews() {
            ArrayList<Review> list = manager.getAllReviews();

            if (list.isEmpty()) {
                System.out.println("No reviews available.");
                return;
            }

            System.out.println();
            for (int i = 0; i < list.size(); i++) {
                list.get(i).display();
            }
        }

        private void deleteReview() {
            System.out.print("Enter the Review ID to delete: ");
            String text = scanner.nextLine().trim();

            try {
                int id = Integer.parseInt(text);
                if (manager.deleteReview(id)) {
                    System.out.println("Review " + id + " deleted.");
                } else {
                    System.out.println("No review found with ID " + id + ".");
                }
            } catch (NumberFormatException e) {
                System.out.println("Invalid ID. Please enter a number.");
            }
        }

        private void showAdminSummary() {
            System.out.println();
            System.out.println("Total Reviews  : " + manager.getTotalReviews());
            System.out.printf("Average Rating : %.2f / 5%n", manager.getAverageRating());
        }
    }

    public static void main(String[] args) {
        ReviewManager manager = new ReviewManager();
        ReviewMenu menu = new ReviewMenu(manager);
        menu.start();
    }
}
