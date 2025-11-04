// 应用程序主文件 - app.js

// 全局变量
let jobs = [];
let currentJobId = null;
let jobsPerPage = 10;
let currentPage = 1;

// DOM元素
const jobList = document.getElementById('jobList');
const jobCount = document.getElementById('jobCount');
const addJobBtn = document.getElementById('addJobBtn');
const jobModal = document.getElementById('jobModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const jobForm = document.getElementById('jobForm');
const modalTitle = document.getElementById('modalTitle');
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const searchInput = document.getElementById('searchInput');
const filterStatus = document.getElementById('filterStatus');
const sortOption = document.getElementById('sortOption');

// 初始化应用
function initApp() {
    // 从localStorage加载数据
    loadJobs();
    
    // 渲染岗位列表
    renderJobList();
    
    // 绑定事件监听器
    addEventListeners();
}

// 从localStorage加载岗位数据
function loadJobs() {
    const savedJobs = localStorage.getItem('jobs');
    if (savedJobs) {
        jobs = JSON.parse(savedJobs);
    }
}

// 保存岗位数据到localStorage
function saveJobs() {
    localStorage.setItem('jobs', JSON.stringify(jobs));
}

// 绑定所有事件监听器
function addEventListeners() {
    // 模态框控制
    addJobBtn.addEventListener('click', openAddModal);
    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // 表单提交
    jobForm.addEventListener('submit', handleFormSubmit);
    
    // 删除功能
    cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    confirmDeleteBtn.addEventListener('click', handleDeleteJob);
    
    // 搜索和筛选
    searchInput.addEventListener('input', handleSearchFilter);
    filterStatus.addEventListener('change', handleSearchFilter);
    sortOption.addEventListener('change', handleSearchFilter);
    
    // 点击模态框外部关闭
    jobModal.addEventListener('click', (e) => {
        if (e.target === jobModal) closeModal();
    });
    
    deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) closeDeleteModal();
    });
}

// 打开添加岗位模态框
function openAddModal() {
    modalTitle.textContent = '添加岗位';
    jobForm.reset();
    currentJobId = null;
    openModal(jobModal);
    // 聚焦到第一个输入框
    document.getElementById('companyName').focus();
}

// 打开编辑岗位模态框
function openEditModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
        modalTitle.textContent = '编辑岗位';
        currentJobId = jobId;
        
        // 填充表单
        document.getElementById('jobId').value = job.id;
        document.getElementById('companyName').value = job.companyName;
        document.getElementById('jobTitle').value = job.jobTitle;
        document.getElementById('salary').value = job.salary || '';
        document.getElementById('location').value = job.location || '';
        document.getElementById('jobRequirements').value = job.jobRequirements || '';
        document.getElementById('notes').value = job.notes || '';
        document.getElementById('status').value = job.status || 'pending';
        
        openModal(jobModal);
    }
}

// 打开删除确认模态框
function openDeleteModal(jobId) {
    currentJobId = jobId;
    openModal(deleteModal);
}

// 打开模态框通用函数
function openModal(modal) {
    modal.classList.remove('hidden');
    // 防止背景滚动
    document.body.style.overflow = 'hidden';
}

// 关闭岗位模态框
function closeModal() {
    jobModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// 关闭删除模态框
function closeDeleteModal() {
    deleteModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// 处理表单提交
function handleFormSubmit(e) {
    e.preventDefault();
    
    const jobData = {
        companyName: document.getElementById('companyName').value.trim(),
        jobTitle: document.getElementById('jobTitle').value.trim(),
        salary: document.getElementById('salary').value.trim(),
        location: document.getElementById('location').value.trim(),
        jobRequirements: document.getElementById('jobRequirements').value.trim(),
        notes: document.getElementById('notes').value.trim(),
        status: document.getElementById('status').value
    };
    
    if (currentJobId === null) {
        // 添加新岗位
        addJob(jobData);
    } else {
        // 更新现有岗位
        updateJob(currentJobId, jobData);
    }
    
    closeModal();
}

// 添加新岗位
function addJob(jobData) {
    const newJob = {
        id: Date.now().toString(), // 使用时间戳作为唯一ID
        ...jobData,
        createdAt: new Date().toISOString()
    };
    
    jobs.push(newJob);
    saveJobs();
    renderJobList();
    showNotification('岗位添加成功！', 'success');
}

// 更新岗位信息
function updateJob(jobId, jobData) {
    const index = jobs.findIndex(j => j.id === jobId);
    if (index !== -1) {
        jobs[index] = {
            ...jobs[index],
            ...jobData,
            updatedAt: new Date().toISOString()
        };
        saveJobs();
        renderJobList();
        showNotification('岗位信息已更新！', 'success');
    }
}

// 处理删除岗位
function handleDeleteJob() {
    deleteJob(currentJobId);
    closeDeleteModal();
}

// 删除岗位
function deleteJob(jobId) {
    const index = jobs.findIndex(j => j.id === jobId);
    if (index !== -1) {
        jobs.splice(index, 1);
        saveJobs();
        renderJobList();
        showNotification('岗位已删除！', 'success');
    }
}

// 处理搜索和筛选
function handleSearchFilter() {
    currentPage = 1; // 重置到第一页
    renderJobList();
}

// 获取过滤和排序后的岗位列表
function getFilteredAndSortedJobs() {
    let filteredJobs = [...jobs];
    
    // 应用搜索
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filteredJobs = filteredJobs.filter(job => 
            job.companyName.toLowerCase().includes(searchTerm) ||
            job.jobTitle.toLowerCase().includes(searchTerm) ||
            (job.location && job.location.toLowerCase().includes(searchTerm))
        );
    }
    
    // 应用状态筛选
    const statusFilter = filterStatus.value;
    if (statusFilter !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.status === statusFilter);
    }
    
    // 应用排序
    const sortBy = sortOption.value;
    filteredJobs.sort((a, b) => {
        switch (sortBy) {
            case 'highestSalary':
                return parseSalary(b.salary) - parseSalary(a.salary);
            case 'lowestSalary':
                return parseSalary(a.salary) - parseSalary(b.salary);
            case 'newest':
            default:
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });
    
    return filteredJobs;
}

// 解析薪资字符串为数字（用于排序）
function parseSalary(salaryStr) {
    if (!salaryStr) return 0;
    
    // 提取数字部分，支持格式如 "15K-25K" 或 "20K" 或 "15000-25000"
    const match = salaryStr.match(/(\d+(?:\.\d+)?)(?:[kK]|)/);
    if (match) {
        let value = parseFloat(match[1]);
        // 如果包含K/k，则乘以1000
        if (match[0].includes('k') || match[0].includes('K')) {
            value *= 1000;
        }
        return value;
    }
    return 0;
}

// 渲染岗位列表
function renderJobList() {
    const filteredJobs = getFilteredAndSortedJobs();
    const totalJobs = filteredJobs.length;
    
    // 更新岗位数量显示
    jobCount.textContent = `(${totalJobs}个岗位)`;
    
    // 清空列表
    jobList.innerHTML = '';
    
    if (totalJobs === 0) {
        // 显示空状态
        jobList.innerHTML = `
            <div class="text-center py-10 text-gray-500">
                <i class="fa fa-inbox text-4xl mb-2"></i>
                <p>暂无符合条件的岗位信息</p>
            </div>
        `;
        return;
    }
    
    // 渲染每个岗位卡片
    filteredJobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobList.appendChild(jobCard);
    });
}

// 创建岗位卡片元素
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'border border-gray-200 rounded-lg p-4 card-hover';
    
    // 获取状态样式类
    const statusClass = getStatusClass(job.status);
    const statusText = getStatusText(job.status);
    
    card.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                    <h3 class="text-lg font-bold text-gray-800">${escapeHTML(job.companyName)}</h3>
                    <span class="px-2 py-0.5 text-xs font-medium rounded-full bg-${statusClass}/10 text-${statusClass}">
                        ${statusText}
                    </span>
                </div>
                <h4 class="text-primary font-semibold mb-3">${escapeHTML(job.jobTitle)}</h4>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    ${job.salary ? `
                        <div class="flex items-center text-gray-600">
                            <i class="fa fa-money text-green-500 mr-2"></i>
                            <span>${escapeHTML(job.salary)}</span>
                        </div>
                    ` : ''}
                    ${job.location ? `
                        <div class="flex items-center text-gray-600">
                            <i class="fa fa-map-marker text-red-500 mr-2"></i>
                            <span>${escapeHTML(job.location)}</span>
                        </div>
                    ` : ''}
                </div>
                
                ${job.jobRequirements ? `
                    <div class="mb-3">
                        <div class="text-sm text-gray-500 mb-1">岗位要求：</div>
                        <p class="text-sm text-gray-600 line-clamp-2">${escapeHTML(job.jobRequirements)}</p>
                    </div>
                ` : ''}
                
                ${job.notes ? `
                    <div class="mb-2">
                        <div class="text-sm text-gray-500 mb-1">备注：</div>
                        <p class="text-sm text-gray-600 italic">${escapeHTML(job.notes)}</p>
                    </div>
                ` : ''}
                
                <div class="text-xs text-gray-400 mt-2">
                    ${formatDate(job.createdAt)} ${job.updatedAt ? `• 更新于 ${formatDate(job.updatedAt)}` : ''}
                </div>
            </div>
            
            <div class="flex gap-2">
                <button class="edit-btn p-2 text-gray-600 hover:text-primary transition-custom" data-id="${job.id}">
                    <i class="fa fa-pencil"></i>
                </button>
                <button class="delete-btn p-2 text-gray-600 hover:text-danger transition-custom" data-id="${job.id}">
                    <i class="fa fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    // 绑定编辑和删除按钮事件
    card.querySelector('.edit-btn').addEventListener('click', () => openEditModal(job.id));
    card.querySelector('.delete-btn').addEventListener('click', () => openDeleteModal(job.id));
    
    return card;
}

// 获取状态对应的CSS类
function getStatusClass(status) {
    switch (status) {
        case 'applied': return 'blue-500';
        case 'interview': return 'purple-500';
        case 'offer': return 'green-500';
        case 'rejected': return 'red-500';
        case 'pending':
        default: return 'gray-500';
    }
}

// 获取状态对应的文本
function getStatusText(status) {
    const statusMap = {
        'pending': '待处理',
        'applied': '已投递',
        'interview': '面试中',
        'offer': '已收到offer',
        'rejected': '已拒绝'
    };
    return statusMap[status] || '未知状态';
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// HTML转义，防止XSS攻击
function escapeHTML(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示通知消息
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-blue-500';
    
    notification.className = `${bgColor} text-white px-4 py-3 rounded-lg shadow-lg fixed bottom-4 right-4 transform transition-all duration-500 translate-y-0 z-50`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fa fa-${type === 'success' ? 'check-circle' : 'info-circle'} mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    // 添加到文档
    document.body.appendChild(notification);
    
    // 3秒后自动移除
    setTimeout(() => {
        notification.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// 添加一些模拟数据（可选，方便演示）
function addMockData() {
    if (jobs.length === 0) {
        const mockJobs = [
            {
                id: '1',
                companyName: '腾讯科技有限公司',
                jobTitle: '前端开发工程师',
                salary: '25K-35K',
                location: '深圳',
                jobRequirements: '1. 本科及以上学历，计算机相关专业\n2. 3年以上前端开发经验\n3. 精通Vue/React等前端框架\n4. 熟悉前端工程化和性能优化',
                notes: 'HR电话：138****1234',
                status: 'interview',
                createdAt: '2024-01-10T10:30:00.000Z'
            },
            {
                id: '2',
                companyName: '阿里巴巴集团',
                jobTitle: '后端开发工程师',
                salary: '30K-40K',
                location: '杭州',
                jobRequirements: '1. 本科及以上学历\n2. 5年以上Java开发经验\n3. 熟悉分布式系统设计\n4. 具备高并发系统开发经验',
                status: 'applied',
                createdAt: '2024-01-09T14:20:00.000Z'
            },
            {
                id: '3',
                companyName: '字节跳动',
                jobTitle: '全栈开发工程师',
                salary: '35K-45K',
                location: '北京/远程',
                jobRequirements: '1. 本科及以上学历\n2. 4年以上全栈开发经验\n3. 熟悉前后端技术栈\n4. 具备良好的代码风格和架构能力',
                status: 'offer',
                createdAt: '2024-01-08T09:15:00.000Z'
            }
        ];
        
        jobs = mockJobs;
        saveJobs();
    }
}

// 启动应用
window.addEventListener('DOMContentLoaded', () => {
    initApp();
    addMockData();
    renderJobList();
});