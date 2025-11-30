<template>
  <div class="element-demo">
    <el-card class="demo-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>Element Plus Components Demo</span>
          <el-button type="primary" size="small">Action</el-button>
        </div>
      </template>
      
      <div class="demo-content">
        <!-- Form Demo -->
        <el-form :model="form" label-width="120px" class="demo-form">
          <el-form-item label="Product Name">
            <el-input v-model="form.name" placeholder="Enter product name" />
          </el-form-item>
          
          <el-form-item label="Category">
            <el-select v-model="form.category" placeholder="Select category">
              <el-option label="Vegetables" value="vegetables" />
              <el-option label="Fruits" value="fruits" />
              <el-option label="Meat" value="meat" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="Price Range">
            <el-slider v-model="form.priceRange" range :min="0" :max="100" />
          </el-form-item>
          
          <el-form-item label="Availability">
            <el-switch v-model="form.available" />
          </el-form-item>
          
          <el-form-item label="Description">
            <el-input 
              v-model="form.description" 
              type="textarea" 
              :rows="3"
              placeholder="Enter product description"
            />
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="submitForm">Submit</el-button>
            <el-button @click="resetForm">Reset</el-button>
          </el-form-item>
        </el-form>
        
        <!-- Table Demo -->
        <el-divider />
        
        <div class="table-section">
          <h3>Product List</h3>
          <el-table :data="tableData" style="width: 100%" stripe>
            <el-table-column prop="name" label="Name" width="180" />
            <el-table-column prop="category" label="Category" width="120" />
            <el-table-column prop="price" label="Price" width="100">
              <template #default="scope">
                <el-tag type="success">${{ scope.row.price }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="stock" label="Stock" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.stock > 10 ? 'success' : 'danger'">
                  {{ scope.row.stock }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="Actions" width="200">
              <template #default="scope">
                <el-button size="small" @click="editProduct(scope.row)">Edit</el-button>
                <el-button size="small" type="danger" @click="deleteProduct(scope.row)">Delete</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        
        <!-- Notification Demo -->
        <el-divider />
        
        <div class="notification-section">
          <h3>Notifications</h3>
          <el-space>
            <el-button @click="showSuccess">Success</el-button>
            <el-button @click="showWarning">Warning</el-button>
            <el-button @click="showError">Error</el-button>
            <el-button @click="showInfo">Info</el-button>
          </el-space>
        </div>
        
        <!-- Dialog Demo -->
        <el-divider />
        
        <div class="dialog-section">
          <h3>Dialog</h3>
          <el-button type="primary" @click="dialogVisible = true">Open Dialog</el-button>
          
          <el-dialog v-model="dialogVisible" title="Product Details" width="500px">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="Product Name">Frozen Vegetables</el-descriptions-item>
              <el-descriptions-item label="Category">Vegetables</el-descriptions-item>
              <el-descriptions-item label="Price">$14.99</el-descriptions-item>
              <el-descriptions-item label="Stock">50</el-descriptions-item>
              <el-descriptions-item label="Description" :span="2">
                Premium frozen vegetable mix with natural goodness preserved through flash-freezing.
              </el-descriptions-item>
            </el-descriptions>
            
            <template #footer>
              <el-button @click="dialogVisible = false">Cancel</el-button>
              <el-button type="primary" @click="dialogVisible = false">Confirm</el-button>
            </template>
          </el-dialog>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

export default {
  name: 'ElementDemo',
  setup() {
    const form = reactive({
      name: '',
      category: '',
      priceRange: [20, 80],
      available: true,
      description: ''
    })
    
    const tableData = ref([
      {
        name: 'Frozen Carrots',
        category: 'Vegetables',
        price: 14.99,
        stock: 25
      },
      {
        name: 'Frozen Broccoli',
        category: 'Vegetables',
        price: 12.99,
        stock: 8
      },
      {
        name: 'Frozen Peas',
        category: 'Vegetables',
        price: 9.99,
        stock: 15
      }
    ])
    
    const dialogVisible = ref(false)
    
    const submitForm = () => {
      ElMessage.success('Form submitted successfully!')
      console.log('Form data:', form)
    }
    
    const resetForm = () => {
      Object.assign(form, {
        name: '',
        category: '',
        priceRange: [20, 80],
        available: true,
        description: ''
      })
      ElMessage.info('Form reset')
    }
    
    const editProduct = (row) => {
      ElMessage.info(`Editing ${row.name}`)
    }
    
    const deleteProduct = (row) => {
      ElMessageBox.confirm(
        `Are you sure you want to delete ${row.name}?`,
        'Warning',
        {
          confirmButtonText: 'Yes',
          cancelButtonText: 'Cancel',
          type: 'warning',
        }
      ).then(() => {
        const index = tableData.value.findIndex(item => item.name === row.name)
        if (index > -1) {
          tableData.value.splice(index, 1)
        }
        ElMessage.success('Product deleted successfully!')
      }).catch(() => {
        ElMessage.info('Delete cancelled')
      })
    }
    
    const showSuccess = () => {
      ElMessage.success('This is a success message!')
    }
    
    const showWarning = () => {
      ElMessage.warning('This is a warning message!')
    }
    
    const showError = () => {
      ElMessage.error('This is an error message!')
    }
    
    const showInfo = () => {
      ElMessage.info('This is an info message!')
    }
    
    return {
      form,
      tableData,
      dialogVisible,
      submitForm,
      resetForm,
      editProduct,
      deleteProduct,
      showSuccess,
      showWarning,
      showError,
      showInfo
    }
  }
}
</script>

<style scoped>
.element-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-card {
  margin-bottom: 2rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.demo-content {
  padding: 1rem 0;
}

.demo-form {
  max-width: 600px;
}

.table-section,
.notification-section,
.dialog-section {
  margin: 2rem 0;
}

.table-section h3,
.notification-section h3,
.dialog-section h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.el-divider {
  margin: 2rem 0;
}

.el-space {
  margin-top: 1rem;
}
</style>
