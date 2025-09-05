let currentZoom = 1;
        const container = document.getElementById('schemaContainer');

        function zoomIn() {
            currentZoom = Math.min(currentZoom + 0.2, 2);
            updateZoom();
        }

        function zoomOut() {
            currentZoom = Math.max(currentZoom - 0.2, 0.5);
            updateZoom();
        }

        function resetZoom() {
            currentZoom = 1;
            updateZoom();
        }

        function updateZoom() {
            container.style.transform = `scale(${currentZoom})`;
            container.style.transformOrigin = 'top left';
        }

        // Add interactive hover effects
        document.querySelectorAll('.table-box').forEach(box => {
            box.addEventListener('mouseenter', function() {
                this.style.zIndex = '1000';
            });
            
            box.addEventListener('mouseleave', function() {
                this.style.zIndex = '5';
            });
        });