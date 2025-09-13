package module.ProductCardsSpringModule.config;

import module.ProductCardsSpringModule.model.User;
import module.ProductCardsSpringModule.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

//@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
//        // Создаем администратора
//        if (!userRepository.existsByUsername("***")) {
//            User admin = new User();
//            admin.setUsername("***");
//            admin.setPassword(passwordEncoder.encode("***"));
//            admin.setRole("ROLE_ADMIN");
//            userRepository.save(admin);
//        }
//
//        // Создаем обычного пользователя
//        if (!userRepository.existsByUsername("***")) {
//            User user = new User();
//            user.setUsername("***");
//            user.setPassword(passwordEncoder.encode("***"));
//            user.setRole("ROLE_USER");
//            userRepository.save(user);
//        }
//
//        // Создаем обычного пользователя
//        if (!userRepository.existsByUsername("***")) {
//            User manager = new User();
//            manager.setUsername("***");
//            manager.setPassword(passwordEncoder.encode("***"));
//            manager.setRole("ROLE_MANAGER");
//            userRepository.save(manager);
//        }
    }
}
