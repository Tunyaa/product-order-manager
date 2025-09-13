package module.ProductCardsSpringModule.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import module.ProductCardsSpringModule.model.Product;
import module.ProductCardsSpringModule.repository.ProductRepository;
import module.ProductCardsSpringModule.service.utils.MethodCommand;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

/**
 *
 * @author tunyaa
 */
@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final ImageService imageService;
    private final MethodCommand methodCommand;

    public ProductService(ProductRepository productRepository, ImageService imageService, MethodCommand methodCommand) {
        this.productRepository = productRepository;
        this.imageService = imageService;
        this.methodCommand = methodCommand;
    }

    // Сохраняет продукт
    public void saveProduct(Product product) {
        productRepository.save(product);
    }

    // Изменяет продукт
    @Transactional
    public void updateProduct(Product product, MultipartFile imageFile) throws IOException {

        // Получает продукт по id, из принимаемого продукта
        Product productById = productRepository.findById(product.getId()).orElseThrow();

        // Если новое изображение не передано, присваивается старый url
//        Не передаётся url из шаблона!!!
        if (imageFile != null && !imageFile.isEmpty()) {
            // Если изображение меняется на новое, старое удаляется.            
            imageService.deleteImage(productById.getImg());
            imageService.saveImageIfExist(imageFile, productById);
        }
        // Присваивает продукту измененные поля
        productById.setCurrentPrice(product.getCurrentPrice());
        productById.setCountry(product.getCountry());
        productById.setCategory(product.getCategory());
        productById.setDescription(product.getDescription());
        productById.setName(product.getName());
        productById.setPacking(product.getPacking());
        productById.setSeasonality(product.getSeasonality());
        productById.setVariety(product.getVariety());
        productById.setWhereBuy(product.getWhereBuy());

        // Обновляет продукт в БД
        productRepository.save(productById);

    }

    // Удаляет продукт
    public void deleteProduct(Long id) {
        try {
            // Получает url изображения
            String img = productRepository.findById(id).get().getImg();

            // Удаляет объект из БД затем изображение  
            productRepository.deleteById(id);
            imageService.deleteImage(img);
        } catch (IOException ex) {
            System.getLogger(ProductService.class.getName()).log(System.Logger.Level.ERROR, (String) null, ex);
        } catch (Exception ex) {
            System.getLogger(ProductService.class.getName())
                    .log(System.Logger.Level.ERROR,
                            "ЭТОТ ПРОДУКТ НЕ МОЖЕТ БЫТЬ УДАЛЕН, ТАК "
                            + "КАК ПОЗИЦИЯ С ЭТИМ ПРОДУКТОМ УЖЕ ЕСТЬ В ЗАКАЗЕ.");
        }

    }

    // Возвращает List всех продуктов
    public List<Product> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return products;
    }

    // Возвращает продукт по id
    public Product findProductById(Long id) {
        Product product = productRepository.findById(id).orElseThrow();
        return product;
    }

    // Возвращает список продуктов по категории продкта
    public List<Product> findProductsByCategory(String category) {
        setMethodCommand("findProductsByCategory", new Object[]{category});
        if (category.equals("allCategories")) {
            return getAllProducts();
        }
        List<Product> findProductsByCategory = productRepository.findProductsByCategory(category);

        return findProductsByCategory;
    }

    // Возвращает список продуктов по названию и сорту
    public List<Product> findProductByName(String productName) {
        setMethodCommand("findProductByName", new Object[]{productName});
        List<Product> products = getAllProducts();
        ArrayList<Product> productsByName = new ArrayList<>();

        for (Product product : products) {
            if (product.getName().toLowerCase().matches(".*" + productName.toLowerCase() + ".*")
                    || product.getVariety().toLowerCase().matches(".*" + productName.toLowerCase() + ".*")) {
                productsByName.add(product);
            }
        }

        return productsByName;
    }

    private void setMethodCommand(String methodName, Object[] args) {
        methodCommand.setMethodName(methodName);
        methodCommand.setArgs(args);
    }

    public List<Product> getProductsByLastRequest() {
        if (methodCommand.getMethodName() != null) {
            switch (methodCommand.getMethodName()) {
                case "findProductsByCategory":
                    return findProductsByCategory((String) methodCommand.getArgs()[0]);
                case "findProductByName":
                    return findProductByName((String) methodCommand.getArgs()[0]);
                default:

            }
        }
        return getAllProducts();
    }
}
