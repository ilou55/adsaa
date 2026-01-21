document.addEventListener('DOMContentLoaded', function() {
    // 缓存DOM节点
    const newTaskInput = document.querySelector('.new-task input');
    const todoList = document.querySelector('.todo-list');
    const doneList = document.querySelector('.done-list');
    const template = document.querySelector('.todo-template');

    // 回车添加新任务
    newTaskInput.onkeyup = function(event) {
        event.stopPropagation();
        if (event.keyCode !== 13) return;

        const newTaskText = this.value.trim();
        if (!newTaskText) return;

        // 克隆模板
        const templateClone = template.cloneNode(true);
        const newTaskNode = templateClone.querySelector('.todo-item');
        
        // 设置任务文本
        newTaskNode.querySelector('.todo-task').innerText = newTaskText;
        newTaskNode.querySelector('.todo-type').innerText = '任务';
        
        // 强制重置新增任务的爱心图标为空心
        const newHeartIcon = newTaskNode.querySelector('.heart-icon');
        newHeartIcon.src = 'heart.png'; // 明确设置为空心未收藏

        // 插入到待办列表首位
        todoList.insertBefore(newTaskNode, todoList.firstChild);
        this.value = '';
        this.focus();
    };

    // 点击图标切换状态（修复收藏/取消收藏判断逻辑）
    document.addEventListener('click', function(event) {
        // 处理完成/未完成图标
        if (event.target.classList.contains('circle-icon')) {
            const icon = event.target;
            const todoItem = icon.closest('.todo-item');
            const todoTask = todoItem.querySelector('.todo-task');

            if (icon.src.includes('circle.png')) {
                icon.src = 'finish.png';
                todoTask.style.textDecoration = 'line-through';
                doneList.appendChild(todoItem);
            } else {
                icon.src = 'circle.png';
                todoTask.style.textDecoration = 'none';
                todoList.insertBefore(todoItem, todoList.firstChild);
            }
        }

        // 处理爱心图标
        if (event.target.classList.contains('heart-icon')) {
            const heartIcon = event.target;
            // 核心修复：提取文件名，再判断
            const fileName = heartIcon.src.split('/').pop(); // 提取最后一段

            if (fileName === 'heart.png') {
                // 收藏：空心→实心
                heartIcon.src = 'fullheart.png';
            } else if (fileName === 'fullheart.png') {
                // 取消收藏：实心→空心
                heartIcon.src = 'heart.png';
            }
            event.stopPropagation(); // 阻止冒泡
        }
    });

    newTaskInput.focus();
});