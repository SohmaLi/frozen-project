<template>
  <div class="about">
    <div class="container">
      <div class="about-hero">
        <h1>Về chúng tôi</h1>
        <p>Top Frozen - Đối tác tin cậy cho các sản phẩm đông lạnh chất lượng cao</p>
      </div>
      
      <div class="about-content">
        <section class="mission">
          <h2>Sứ mệnh của chúng tôi</h2>
          <p>
            Chúng tôi cam kết mang đến cho khách hàng những sản phẩm đông lạnh 
            tươi ngon nhất, được bảo quản trong điều kiện tối ưu để đảm bảo 
            chất lượng và an toàn thực phẩm.
          </p>
        </section>
        
        <section class="values">
          <h2>Giá trị cốt lõi</h2>
          <div class="values-grid">
            <div class="value-item">
              <h3>Chất lượng</h3>
              <p>Chúng tôi luôn đặt chất lượng lên hàng đầu trong mọi sản phẩm</p>
            </div>
            <div class="value-item">
              <h3>Uy tín</h3>
              <p>Xây dựng lòng tin với khách hàng thông qua sự minh bạch và trung thực</p>
            </div>
            <div class="value-item">
              <h3>Đổi mới</h3>
              <p>Không ngừng cải tiến quy trình và công nghệ bảo quản</p>
            </div>
            <div class="value-item">
              <h3>Phục vụ</h3>
              <p>Đặt khách hàng làm trung tâm trong mọi hoạt động</p>
            </div>
          </div>
        </section>
        
        <section class="team">
          <h2>Đội ngũ của chúng tôi</h2>
          <p>
            Với đội ngũ chuyên gia giàu kinh nghiệm trong lĩnh vực thực phẩm 
            và logistics, chúng tôi tự tin mang đến dịch vụ tốt nhất cho khách hàng.
          </p>
        </section>
        
        <section class="contact">
          <h2>Liên hệ</h2>
          <div class="contact-info">
            <div class="contact-item">
              <h3>Địa chỉ</h3>
              <p>123 Đường ABC, Quận XYZ, TP.HCM</p>
            </div>
            <div class="contact-item">
              <h3>Điện thoại</h3>
              <p>0123 456 789</p>
            </div>
            <div class="contact-item">
              <h3>Email</h3>
              <p>info@topfrozen.com</p>
            </div>
            <div class="contact-item">
              <h3>Giờ làm việc</h3>
              <p>Thứ 2 - Thứ 6: 8:00 - 17:00</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.about-hero {
  text-align: center;
  padding: 4rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
  margin-bottom: 3rem;
}

.about-hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.about-hero p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.about-content {
  background: white;
  border-radius: 10px;
  padding: 3rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.about-content section {
  margin-bottom: 3rem;
}

.about-content section:last-child {
  margin-bottom: 0;
}

.about-content h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  border-bottom: 3px solid #3498db;
  padding-bottom: 0.5rem;
}

.about-content p {
  color: #666;
  line-height: 1.8;
  font-size: 1.1rem;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.value-item {
  text-align: center;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 10px;
  transition: transform 0.3s;
}

.value-item:hover {
  transform: translateY(-5px);
}

.value-item h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.value-item p {
  color: #666;
  line-height: 1.6;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.contact-item {
  padding: 1.5rem;
  background-color: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #3498db;
}

.contact-item h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
}

.contact-item p {
  color: #666;
  margin: 0;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .about-hero h1 {
    font-size: 2rem;
  }
  
  .about-content {
    padding: 2rem;
  }
  
  .values-grid,
  .contact-info {
    grid-template-columns: 1fr;
  }
}
</style>
